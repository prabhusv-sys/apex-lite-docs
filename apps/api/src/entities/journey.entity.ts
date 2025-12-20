/**
 * APEX Lite - Journey Entity
 * Tracks the lifecycle of business processes
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { Tenant } from './tenant.entity';
import { JourneyType } from './journey-type.entity';
import { BusinessEntity } from './business-entity.entity';
import { Event } from './event.entity';
import { Alert } from './alert.entity';

export type JourneyStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'PAUSED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'DELAYED'
  | 'AT_RISK'
  | 'FAILED';

export type HealthStatus = 'HEALTHY' | 'WARNING' | 'CRITICAL' | 'UNKNOWN';

@Entity('journeys')
export class Journey {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id' })
  @Index()
  tenantId: string;

  @Column({ name: 'journey_type_id' })
  @Index()
  journeyTypeId: string;

  @Column({ name: 'entity_id', nullable: true })
  @Index()
  entityId: string;

  @Column({ name: 'external_reference', length: 255, nullable: true })
  @Index()
  externalReference: string;

  @Column({ type: 'varchar', length: 20, default: 'PENDING' })
  @Index()
  status: JourneyStatus;

  @Column({ name: 'health_score', type: 'int', default: 100 })
  @Index()
  healthScore: number;

  @Column({ name: 'health_status', type: 'varchar', length: 20, default: 'HEALTHY' })
  healthStatus: HealthStatus;

  @Column({ name: 'current_milestone', length: 100, nullable: true })
  currentMilestone: string;

  @Column({ name: 'completed_milestones', type: 'text', array: true, default: [] })
  completedMilestones: string[];

  @Column({ name: 'start_time', type: 'timestamptz' })
  startTime: Date;

  @Column({ name: 'expected_end_time', type: 'timestamptz', nullable: true })
  expectedEndTime: Date;

  @Column({ name: 'actual_end_time', type: 'timestamptz', nullable: true })
  actualEndTime: Date;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Tenant, (tenant) => tenant.journeys)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @ManyToOne(() => JourneyType, (journeyType) => journeyType.journeys)
  @JoinColumn({ name: 'journey_type_id' })
  journeyType: JourneyType;

  @ManyToOne(() => BusinessEntity, (entity) => entity.journeys, { nullable: true })
  @JoinColumn({ name: 'entity_id' })
  entity: BusinessEntity;

  @OneToMany(() => Event, (event) => event.journey)
  events: Event[];

  @OneToMany(() => Alert, (alert) => alert.journey)
  alerts: Alert[];
}
