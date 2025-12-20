/**
 * APEX Lite - Events Service
 * Business logic for event ingestion and management
 */

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from '../../entities/event.entity';
import { CreateEventDto, EventListQueryDto } from './dto/event.dto';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  /**
   * Create a new event
   */
  async create(createEventDto: CreateEventDto): Promise<Event> {
    this.logger.debug(`Creating event: ${createEventDto.eventType}`);

    const event = this.eventRepository.create({
      tenantId: createEventDto.tenantId,
      eventType: createEventDto.eventType,
      source: createEventDto.source,
      timestamp: new Date(createEventDto.timestamp),
      journeyId: createEventDto.journeyId,
      payload: createEventDto.payload,
      metadata: createEventDto.metadata,
      processed: false,
    });

    const saved = await this.eventRepository.save(event);
    this.logger.log(`Event created: ${saved.id} (${saved.eventType})`);

    return saved;
  }

  /**
   * Find all events with filtering
   */
  async findAll(query: EventListQueryDto): Promise<{
    events: Event[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const { tenantId, journeyId, eventType, page = 1, pageSize = 20 } = query;

    const qb = this.eventRepository.createQueryBuilder('event');

    if (tenantId) {
      qb.andWhere('event.tenantId = :tenantId', { tenantId });
    }

    if (journeyId) {
      qb.andWhere('event.journeyId = :journeyId', { journeyId });
    }

    if (eventType) {
      qb.andWhere('event.eventType = :eventType', { eventType });
    }

    qb.orderBy('event.timestamp', 'DESC');

    const total = await qb.getCount();
    const totalPages = Math.ceil(total / pageSize);

    qb.skip((page - 1) * pageSize).take(pageSize);

    const events = await qb.getMany();

    return {
      events,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  /**
   * Find event by ID
   */
  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({ where: { id } });

    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }

    return event;
  }

  /**
   * Find events by journey ID
   */
  async findByJourneyId(journeyId: string): Promise<Event[]> {
    return this.eventRepository.find({
      where: { journeyId },
      order: { timestamp: 'ASC' },
    });
  }

  /**
   * Mark event as processed
   */
  async markProcessed(id: string, error?: string): Promise<Event> {
    const event = await this.findOne(id);

    event.processed = true;
    event.processedAt = new Date();
    if (error) {
      event.processingError = error;
    }

    return this.eventRepository.save(event);
  }

  /**
   * Get unprocessed events
   */
  async getUnprocessed(limit: number = 100): Promise<Event[]> {
    return this.eventRepository.find({
      where: { processed: false },
      order: { timestamp: 'ASC' },
      take: limit,
    });
  }

  /**
   * Get event statistics
   */
  async getStats(tenantId: string): Promise<{
    total: number;
    processed: number;
    unprocessed: number;
    byType: Record<string, number>;
  }> {
    const total = await this.eventRepository.count({
      where: { tenantId },
    });

    const processed = await this.eventRepository.count({
      where: { tenantId, processed: true },
    });

    const typeStats = await this.eventRepository
      .createQueryBuilder('event')
      .select('event.eventType', 'eventType')
      .addSelect('COUNT(*)', 'count')
      .where('event.tenantId = :tenantId', { tenantId })
      .groupBy('event.eventType')
      .getRawMany();

    const byType: Record<string, number> = {};
    typeStats.forEach((stat) => {
      byType[stat.eventType] = parseInt(stat.count, 10);
    });

    return {
      total,
      processed,
      unprocessed: total - processed,
      byType,
    };
  }
}
