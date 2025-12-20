/**
 * APEX Lite - Industry Entity
 * Industry vertical configuration (Maritime, Logistics, etc.)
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
import { Tenant } from './tenant.entity';
import { JourneyType } from './journey-type.entity';
import { BusinessEntity } from './business-entity.entity';

export type IndustryCode = 'MARITIME' | 'LOGISTICS' | 'MANUFACTURING' | 'ENERGY' | 'FINANCE';

@Entity('industries')
@Unique(['tenantId', 'code'])
export class Industry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id' })
  tenantId: string;

  @Column({ length: 50 })
  code: IndustryCode;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'jsonb', default: {} })
  config: {
    entityTypes?: string[];
    eventTypes?: string[];
    customFields?: Array<{
      name: string;
      type: string;
      required?: boolean;
    }>;
  };

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Tenant, (tenant) => tenant.industries)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @OneToMany(() => JourneyType, (journeyType) => journeyType.industry)
  journeyTypes: JourneyType[];

  @OneToMany(() => BusinessEntity, (entity) => entity.industry)
  entities: BusinessEntity[];
}
