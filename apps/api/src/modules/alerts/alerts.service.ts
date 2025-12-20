/**
 * APEX Lite - Alerts Service
 */

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alert, AlertSeverity, AlertStatus } from '../../entities/alert.entity';
import {
  CreateAlertDto,
  UpdateAlertDto,
  AlertListQueryDto,
  AcknowledgeAlertDto,
  ResolveAlertDto,
  EscalateAlertDto,
  SuppressAlertDto,
} from './dto/alert.dto';

@Injectable()
export class AlertsService {
  private readonly logger = new Logger(AlertsService.name);

  constructor(
    @InjectRepository(Alert)
    private readonly alertRepository: Repository<Alert>,
  ) {}

  async create(createAlertDto: CreateAlertDto): Promise<Alert> {
    const alert = this.alertRepository.create({
      tenantId: createAlertDto.tenantId,
      journeyId: createAlertDto.journeyId,
      eventId: createAlertDto.eventId,
      ruleId: createAlertDto.ruleId,
      severity: createAlertDto.severity as AlertSeverity,
      status: 'NEW' as AlertStatus,
      title: createAlertDto.title,
      message: createAlertDto.message,
      details: createAlertDto.details,
      escalationLevel: 0,
    });
    const saved = await this.alertRepository.save(alert);
    this.logger.log(`Alert created: ${saved.id}`);
    return saved;
  }

  async findAll(query: AlertListQueryDto) {
    const { tenantId, journeyId, severity, status, page = 1, pageSize = 20 } = query;
    const qb = this.alertRepository.createQueryBuilder('alert');

    if (tenantId) qb.andWhere('alert.tenantId = :tenantId', { tenantId });
    if (journeyId) qb.andWhere('alert.journeyId = :journeyId', { journeyId });
    if (severity) qb.andWhere('alert.severity = :severity', { severity });
    if (status) qb.andWhere('alert.status = :status', { status });

    qb.orderBy('alert.createdAt', 'DESC');
    const total = await qb.getCount();
    qb.skip((page - 1) * pageSize).take(pageSize);
    const alerts = await qb.getMany();

    return { alerts, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  }

  async findOne(id: string): Promise<Alert> {
    const alert = await this.alertRepository.findOne({ where: { id } });
    if (!alert) throw new NotFoundException(`Alert ${id} not found`);
    return alert;
  }

  async update(id: string, dto: UpdateAlertDto): Promise<Alert> {
    const alert = await this.findOne(id);
    Object.assign(alert, dto);
    return this.alertRepository.save(alert);
  }

  async acknowledge(id: string, dto: AcknowledgeAlertDto): Promise<Alert> {
    const alert = await this.findOne(id);
    alert.status = 'ACKNOWLEDGED';
    alert.acknowledgedBy = dto.acknowledgedBy;
    alert.acknowledgedAt = new Date();
    return this.alertRepository.save(alert);
  }

  async resolve(id: string, dto: ResolveAlertDto): Promise<Alert> {
    const alert = await this.findOne(id);
    alert.status = 'RESOLVED';
    alert.resolvedBy = dto.resolvedBy;
    alert.resolvedAt = new Date();
    alert.resolution = dto.resolution;
    return this.alertRepository.save(alert);
  }

  async escalate(id: string, dto: EscalateAlertDto): Promise<Alert> {
    const alert = await this.findOne(id);
    alert.status = 'ESCALATED';
    alert.escalationLevel += 1;
    alert.escalatedAt = new Date();
    if (dto.reason) {
      alert.details = { ...alert.details, escalationReason: dto.reason };
    }
    return this.alertRepository.save(alert);
  }

  async suppress(id: string, dto: SuppressAlertDto): Promise<Alert> {
    const alert = await this.findOne(id);
    alert.status = 'SUPPRESSED';
    alert.suppressedUntil = new Date(dto.suppressUntil);
    return this.alertRepository.save(alert);
  }

  async findByJourneyId(journeyId: string): Promise<Alert[]> {
    return this.alertRepository.find({ where: { journeyId }, order: { createdAt: 'DESC' } });
  }

  async getActive(tenantId: string): Promise<Alert[]> {
    return this.alertRepository
      .createQueryBuilder('alert')
      .where('alert.tenantId = :tenantId', { tenantId })
      .andWhere('alert.status NOT IN (:...statuses)', { statuses: ['RESOLVED', 'SUPPRESSED'] })
      .orderBy('alert.severity', 'DESC')
      .getMany();
  }

  async getStats(tenantId: string) {
    const total = await this.alertRepository.count({ where: { tenantId } });
    const bySeverity: Record<string, number> = {};
    const byStatus: Record<string, number> = {};

    const sevStats = await this.alertRepository
      .createQueryBuilder('a').select('a.severity', 's').addSelect('COUNT(*)', 'c')
      .where('a.tenantId = :tenantId', { tenantId }).groupBy('a.severity').getRawMany();
    sevStats.forEach((r) => (bySeverity[r.s] = parseInt(r.c)));

    const statStats = await this.alertRepository
      .createQueryBuilder('a').select('a.status', 's').addSelect('COUNT(*)', 'c')
      .where('a.tenantId = :tenantId', { tenantId }).groupBy('a.status').getRawMany();
    statStats.forEach((r) => (byStatus[r.s] = parseInt(r.c)));

    const activeCount = await this.alertRepository
      .createQueryBuilder('a').where('a.tenantId = :tenantId', { tenantId })
      .andWhere('a.status NOT IN (:...s)', { s: ['RESOLVED', 'SUPPRESSED'] }).getCount();

    return { total, bySeverity, byStatus, activeCount, avgResolutionTimeMinutes: 0 };
  }

  async remove(id: string): Promise<void> {
    const alert = await this.findOne(id);
    await this.alertRepository.remove(alert);
  }
}
