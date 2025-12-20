/**
 * APEX Lite - Journeys Service
 * Business logic for journey tracking and lifecycle management
 */

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Journey, JourneyStatus, HealthStatus } from '../../entities/journey.entity';
import { JourneyType } from '../../entities/journey-type.entity';
import {
  CreateJourneyDto,
  UpdateJourneyDto,
  JourneyListQueryDto,
  CompleteMilestoneDto,
} from './dto/journey.dto';

@Injectable()
export class JourneysService {
  private readonly logger = new Logger(JourneysService.name);

  constructor(
    @InjectRepository(Journey)
    private readonly journeyRepository: Repository<Journey>,
    @InjectRepository(JourneyType)
    private readonly journeyTypeRepository: Repository<JourneyType>,
  ) {}

  /**
   * Create a new journey
   */
  async create(createJourneyDto: CreateJourneyDto): Promise<Journey> {
    this.logger.debug(`Creating journey for type: ${createJourneyDto.journeyTypeId}`);

    // Verify journey type exists
    const journeyType = await this.journeyTypeRepository.findOne({
      where: { id: createJourneyDto.journeyTypeId },
    });

    if (!journeyType) {
      throw new NotFoundException(
        `Journey type ${createJourneyDto.journeyTypeId} not found`,
      );
    }

    const journey = this.journeyRepository.create({
      tenantId: createJourneyDto.tenantId,
      journeyTypeId: createJourneyDto.journeyTypeId,
      entityId: createJourneyDto.entityId,
      externalReference: createJourneyDto.externalReference,
      startTime: new Date(createJourneyDto.startTime),
      expectedEndTime: createJourneyDto.expectedEndTime
        ? new Date(createJourneyDto.expectedEndTime)
        : undefined,
      metadata: createJourneyDto.metadata || {},
      status: 'ACTIVE' as JourneyStatus,
      healthScore: 100,
      healthStatus: 'HEALTHY' as HealthStatus,
      completedMilestones: [],
    });

    const saved = await this.journeyRepository.save(journey);
    this.logger.log(`Journey created: ${saved.id}`);

    return saved;
  }

  /**
   * Find all journeys with filtering
   */
  async findAll(query: JourneyListQueryDto): Promise<{
    journeys: Journey[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const {
      tenantId,
      journeyTypeId,
      entityId,
      status,
      healthScoreMin,
      healthScoreMax,
      page = 1,
      pageSize = 20,
    } = query;

    const qb = this.journeyRepository
      .createQueryBuilder('journey')
      .leftJoinAndSelect('journey.journeyType', 'journeyType');

    if (tenantId) {
      qb.andWhere('journey.tenantId = :tenantId', { tenantId });
    }

    if (journeyTypeId) {
      qb.andWhere('journey.journeyTypeId = :journeyTypeId', { journeyTypeId });
    }

    if (entityId) {
      qb.andWhere('journey.entityId = :entityId', { entityId });
    }

    if (status) {
      qb.andWhere('journey.status = :status', { status });
    }

    if (healthScoreMin !== undefined) {
      qb.andWhere('journey.healthScore >= :healthScoreMin', { healthScoreMin });
    }

    if (healthScoreMax !== undefined) {
      qb.andWhere('journey.healthScore <= :healthScoreMax', { healthScoreMax });
    }

    qb.orderBy('journey.updatedAt', 'DESC');

    const total = await qb.getCount();
    const totalPages = Math.ceil(total / pageSize);

    qb.skip((page - 1) * pageSize).take(pageSize);

    const journeys = await qb.getMany();

    return {
      journeys,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  /**
   * Find journey by ID
   */
  async findOne(id: string): Promise<Journey> {
    const journey = await this.journeyRepository.findOne({
      where: { id },
      relations: ['journeyType', 'events', 'alerts'],
    });

    if (!journey) {
      throw new NotFoundException(`Journey with ID ${id} not found`);
    }

    return journey;
  }

  /**
   * Update journey
   */
  async update(id: string, updateJourneyDto: UpdateJourneyDto): Promise<Journey> {
    const journey = await this.findOne(id);

    if (updateJourneyDto.status) {
      journey.status = updateJourneyDto.status as JourneyStatus;
    }

    if (updateJourneyDto.currentMilestone) {
      journey.currentMilestone = updateJourneyDto.currentMilestone;
    }

    if (updateJourneyDto.healthScore !== undefined) {
      journey.healthScore = updateJourneyDto.healthScore;
      journey.healthStatus = this.calculateHealthStatus(updateJourneyDto.healthScore);
    }

    if (updateJourneyDto.expectedEndTime) {
      journey.expectedEndTime = new Date(updateJourneyDto.expectedEndTime);
    }

    if (updateJourneyDto.actualEndTime) {
      journey.actualEndTime = new Date(updateJourneyDto.actualEndTime);
    }

    if (updateJourneyDto.metadata) {
      journey.metadata = { ...journey.metadata, ...updateJourneyDto.metadata };
    }

    return this.journeyRepository.save(journey);
  }

  /**
   * Complete a milestone
   */
  async completeMilestone(
    id: string,
    dto: CompleteMilestoneDto,
  ): Promise<Journey> {
    const journey = await this.findOne(id);

    if (!journey.completedMilestones.includes(dto.milestoneCode)) {
      journey.completedMilestones = [
        ...journey.completedMilestones,
        dto.milestoneCode,
      ];
    }

    journey.currentMilestone = dto.milestoneCode;

    return this.journeyRepository.save(journey);
  }

  /**
   * Cancel journey
   */
  async cancel(id: string): Promise<Journey> {
    return this.update(id, { status: 'CANCELLED' as any });
  }

  /**
   * Complete journey
   */
  async complete(id: string): Promise<Journey> {
    const journey = await this.findOne(id);
    journey.status = 'COMPLETED';
    journey.actualEndTime = new Date();
    return this.journeyRepository.save(journey);
  }

  /**
   * Get journey statistics
   */
  async getStats(tenantId: string): Promise<{
    total: number;
    byStatus: Record<string, number>;
    byHealth: Record<string, number>;
    avgHealthScore: number;
  }> {
    const total = await this.journeyRepository.count({
      where: { tenantId },
    });

    const statusStats = await this.journeyRepository
      .createQueryBuilder('journey')
      .select('journey.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .where('journey.tenantId = :tenantId', { tenantId })
      .groupBy('journey.status')
      .getRawMany();

    const byStatus: Record<string, number> = {};
    statusStats.forEach((stat) => {
      byStatus[stat.status] = parseInt(stat.count, 10);
    });

    const healthStats = await this.journeyRepository
      .createQueryBuilder('journey')
      .select('journey.healthStatus', 'healthStatus')
      .addSelect('COUNT(*)', 'count')
      .where('journey.tenantId = :tenantId', { tenantId })
      .groupBy('journey.healthStatus')
      .getRawMany();

    const byHealth: Record<string, number> = {};
    healthStats.forEach((stat) => {
      byHealth[stat.healthStatus] = parseInt(stat.count, 10);
    });

    const avgResult = await this.journeyRepository
      .createQueryBuilder('journey')
      .select('AVG(journey.healthScore)', 'avg')
      .where('journey.tenantId = :tenantId', { tenantId })
      .getRawOne();

    return {
      total,
      byStatus,
      byHealth,
      avgHealthScore: Math.round(parseFloat(avgResult?.avg || '0')),
    };
  }

  /**
   * Calculate health status from score
   */
  private calculateHealthStatus(score: number): HealthStatus {
    if (score >= 80) return 'HEALTHY';
    if (score >= 50) return 'WARNING';
    return 'CRITICAL';
  }
}
