/**
 * APEX Lite - Journey Type Entity
 * Defines journey templates with milestones and SLA config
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
  Unique,
} from 'typeorm';
import { Industry } from './industry.entity';
import { Journey } from './journey.entity';

export interface MilestoneDefinition {
  code: string;
  name: string;
  description?: string;
  order: number;
  isRequired: boolean;
  triggerEventTypes: string[];
  expectedDuration?: {
    value: number;
    unit: 'minutes' | 'hours' | 'days' | 'weeks';
  };
}

export interface SLAConfig {
  totalDuration?: {
    value: number;
    unit: 'minutes' | 'hours' | 'days' | 'weeks';
  };
  milestoneDeadlines?: Record<string, { value: number; unit: string }>;
  warningThreshold?: number;
  criticalThreshold?: number;
}

export interface HealthRule {
  id: string;
  name: string;
  condition: Record<string, unknown>;
  impact: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

@Entity('journey_types')
@Unique(['industryId', 'code'])
export class JourneyType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'industry_id' })
  industryId: string;

  @Column({ length: 100 })
  code: string;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'jsonb', default: [] })
  milestones: MilestoneDefinition[];

  @Column({ type: 'jsonb', default: {} })
  slaConfig: SLAConfig;

  @Column({ type: 'jsonb', default: [] })
  healthRules: HealthRule[];

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Industry, (industry) => industry.journeyTypes)
  @JoinColumn({ name: 'industry_id' })
  industry: Industry;

  @OneToMany(() => Journey, (journey) => journey.journeyType)
  journeys: Journey[];
}
