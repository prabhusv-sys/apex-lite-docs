/**
 * APEX Lite - Entity Types
 * Business entity definitions across industries
 */

import { IndustryCode, GeoPosition, Address } from './events.js';

// ===========================================
// Base Entity
// ===========================================

export interface Entity {
  id: string;
  tenantId: string;
  industryId: string;
  industryCode: IndustryCode;
  externalId: string;
  entityType: string;
  name: string;
  description?: string;
  status: EntityStatus;
  metadata: Record<string, unknown>;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type EntityStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

// ===========================================
// Maritime Entities
// ===========================================

export interface Vessel extends Entity {
  industryCode: 'MARITIME';
  entityType: 'VESSEL';
  metadata: VesselMetadata;
}

export interface VesselMetadata {
  imo: string;
  mmsi?: string;
  callSign?: string;
  flag?: string;
  vesselType?: string;
  grossTonnage?: number;
  deadweight?: number;
  length?: number;
  beam?: number;
  draft?: number;
  yearBuilt?: number;
  owner?: string;
  operator?: string;
  currentPosition?: GeoPosition;
  [key: string]: unknown;
}

export interface Port extends Entity {
  industryCode: 'MARITIME';
  entityType: 'PORT';
  metadata: PortMetadata;
}

export interface PortMetadata {
  unlocode: string;
  country: string;
  timezone: string;
  coordinates: GeoPosition;
  terminals?: Terminal[];
  [key: string]: unknown;
}

export interface Terminal {
  code: string;
  name: string;
  type: string;
  berths?: Berth[];
}

export interface Berth {
  number: string;
  length?: number;
  depth?: number;
  status?: string;
}

// ===========================================
// Logistics Entities
// ===========================================

export interface Warehouse extends Entity {
  industryCode: 'LOGISTICS';
  entityType: 'WAREHOUSE';
  metadata: WarehouseMetadata;
}

export interface WarehouseMetadata {
  code: string;
  address: Address;
  capacity?: number;
  capacityUnit?: string;
  type?: string;
  operatingHours?: OperatingHours;
  [key: string]: unknown;
}

export interface Carrier extends Entity {
  industryCode: 'LOGISTICS';
  entityType: 'CARRIER';
  metadata: CarrierMetadata;
}

export interface CarrierMetadata {
  code: string;
  carrierType: 'AIR' | 'SEA' | 'ROAD' | 'RAIL';
  trackingUrlTemplate?: string;
  apiEnabled?: boolean;
  [key: string]: unknown;
}

// ===========================================
// Manufacturing Entities
// ===========================================

export interface Machine extends Entity {
  industryCode: 'MANUFACTURING';
  entityType: 'MACHINE';
  metadata: MachineMetadata;
}

export interface MachineMetadata {
  serialNumber: string;
  manufacturer?: string;
  model?: string;
  location?: string;
  line?: string;
  capacity?: number;
  capacityUnit?: string;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  [key: string]: unknown;
}

export interface Product extends Entity {
  industryCode: 'MANUFACTURING';
  entityType: 'PRODUCT';
  metadata: ProductMetadata;
}

export interface ProductMetadata {
  sku: string;
  category?: string;
  unitOfMeasure?: string;
  weight?: number;
  weightUnit?: string;
  dimensions?: Dimensions;
  bom?: BillOfMaterial[];
  [key: string]: unknown;
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
  unit: string;
}

export interface BillOfMaterial {
  componentSku: string;
  quantity: number;
}

// ===========================================
// Common Types
// ===========================================

export interface OperatingHours {
  monday?: DayHours;
  tuesday?: DayHours;
  wednesday?: DayHours;
  thursday?: DayHours;
  friday?: DayHours;
  saturday?: DayHours;
  sunday?: DayHours;
}

export interface DayHours {
  open: string; // HH:MM
  close: string; // HH:MM
  closed?: boolean;
}

// ===========================================
// Entity Queries
// ===========================================

export interface EntityFilter {
  tenantId?: string;
  industryId?: string;
  industryCode?: IndustryCode;
  entityType?: string;
  status?: EntityStatus;
  search?: string;
  tags?: string[];
}

export interface EntitySortOptions {
  field: 'name' | 'createdAt' | 'updatedAt';
  order: 'asc' | 'desc';
}

export interface EntityPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface EntityListResponse {
  entities: Entity[];
  pagination: EntityPagination;
}
