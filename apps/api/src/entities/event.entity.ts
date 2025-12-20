/**
 * APEX Lite - Event Entity
 * Stores all incoming events for journeys
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Journey } from './journey.entity';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'journey_id', nullable: true })
  @Index()
  journeyId: string;

  @Column({ name: 'tenant_id' })
  @Index()
  tenantId: string;

  @Column({ name: 'event_type', length: 100 })
  @Index()
  eventType: string;

  @Column({ length: 255 })
  source: string;

  @Column({ type: 'timestamptz' })
  @Index()
  timestamp: Date;

  @Column({ name: 'received_at', type: 'timestamptz', default: () => 'NOW()' })
  receivedAt: Date;

  @Column({ type: 'jsonb' })
  payload: Record<string, unknown>;

  @Column({ type: 'jsonb', nullable: true })
  metadata: {
    correlationId?: string;
    causationId?: string;
    userId?: string;
    clientIp?: string;
    tags?: string[];
  };

  @Column({ default: false })
  @Index()
  processed: boolean;

  @Column({ name: 'processed_at', type: 'timestamptz', nullable: true })
  processedAt: Date;

  @Column({ name: 'processing_error', type: 'text', nullable: true })
  processingError: string;

  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @ManyToOne(() => Journey, (journey) => journey.events, { nullable: true })
  @JoinColumn({ name: 'journey_id' })
  journey: Journey;
}
