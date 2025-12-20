/**
 * APEX Lite - Business Entity
 * Represents tracked business objects (Vessels, Orders, Products, etc.)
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
  Index,
} from 'typeorm';
import { Industry } from './industry.entity';
import { Journey } from './journey.entity';

export type EntityStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

@Entity('business_entities')
@Unique(['industryId', 'externalId', 'entityType'])
export class BusinessEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'industry_id' })
  industryId: string;

  @Column({ name: 'external_id', length: 255 })
  @Index()
  externalId: string;

  @Column({ name: 'entity_type', length: 100 })
  @Index()
  entityType: string;

  @Column({ length: 255, nullable: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'varchar', length: 20, default: 'ACTIVE' })
  status: EntityStatus;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, unknown>;

  @Column({ type: 'text', array: true, default: [] })
  tags: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Industry, (industry) => industry.entities)
  @JoinColumn({ name: 'industry_id' })
  industry: Industry;

  @OneToMany(() => Journey, (journey) => journey.entity)
  journeys: Journey[];
}
