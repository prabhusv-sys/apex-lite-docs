/**
 * APEX Lite - Tenant Entity
 * Multi-tenant support for the platform
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Industry } from './industry.entity';
import { Journey } from './journey.entity';

@Entity('tenants')
export class Tenant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 100, unique: true })
  subdomain: string;

  @Column({ type: 'jsonb', default: {} })
  settings: {
    timezone?: string;
    dateFormat?: string;
    locale?: string;
    features?: Record<string, boolean>;
  };

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => Industry, (industry) => industry.tenant)
  industries: Industry[];

  @OneToMany(() => Journey, (journey) => journey.tenant)
  journeys: Journey[];
}
