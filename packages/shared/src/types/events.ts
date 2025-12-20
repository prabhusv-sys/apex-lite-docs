/**
 * APEX Lite - Event Types
 * Core event definitions used across all services
 */

// ===========================================
// Base Event Types
// ===========================================

export interface BaseEvent {
  id: string;
  source: string;
  timestamp: Date;
  receivedAt: Date;
  version: string;
}

export interface ApexEvent extends BaseEvent {
  tenantId: string;
  industryCode: IndustryCode;
  eventType: string;
  entityId: string;
  entityType: string;
  journeyId?: string;
  payload: Record<string, unknown>;
  metadata?: EventMetadata;
}

export interface EventMetadata {
  correlationId?: string;
  causationId?: string;
  userId?: string;
  clientIp?: string;
  userAgent?: string;
  tags?: string[];
}

// ===========================================
// Industry Codes
// ===========================================

export type IndustryCode = 
  | 'MARITIME'
  | 'LOGISTICS'
  | 'MANUFACTURING'
  | 'ENERGY'
  | 'FINANCE';

// ===========================================
// Maritime Events
// ===========================================

export interface MaritimeEvent extends ApexEvent {
  industryCode: 'MARITIME';
  eventType: MaritimeEventType;
  payload: MaritimeEventPayload;
}

export type MaritimeEventType =
  | 'VESSEL_DEPARTURE'
  | 'VESSEL_ARRIVAL'
  | 'CARGO_LOADED'
  | 'CARGO_DISCHARGED'
  | 'ETA_UPDATE'
  | 'DELAY_REPORTED'
  | 'PORT_CALL_STARTED'
  | 'PORT_CALL_ENDED'
  | 'BERTH_ASSIGNED'
  | 'BERTH_RELEASED';

export interface MaritimeEventPayload {
  vesselId?: string;
  vesselName?: string;
  imo?: string;
  mmsi?: string;
  portCode?: string;
  portName?: string;
  terminalCode?: string;
  berthNumber?: string;
  cargoType?: string;
  cargoQuantity?: number;
  cargoUnit?: string;
  eta?: Date;
  etd?: Date;
  ata?: Date;
  atd?: Date;
  delayMinutes?: number;
  delayReason?: string;
  position?: GeoPosition;
  [key: string]: unknown;
}

// ===========================================
// Logistics Events
// ===========================================

export interface LogisticsEvent extends ApexEvent {
  industryCode: 'LOGISTICS';
  eventType: LogisticsEventType;
  payload: LogisticsEventPayload;
}

export type LogisticsEventType =
  | 'ORDER_CREATED'
  | 'ORDER_CONFIRMED'
  | 'PICKED'
  | 'PACKED'
  | 'SHIPPED'
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'DELIVERY_FAILED'
  | 'RETURNED';

export interface LogisticsEventPayload {
  orderId?: string;
  shipmentId?: string;
  trackingNumber?: string;
  carrierId?: string;
  carrierName?: string;
  warehouseId?: string;
  originAddress?: Address;
  destinationAddress?: Address;
  items?: OrderItem[];
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  status?: string;
  [key: string]: unknown;
}

// ===========================================
// Manufacturing Events
// ===========================================

export interface ManufacturingEvent extends ApexEvent {
  industryCode: 'MANUFACTURING';
  eventType: ManufacturingEventType;
  payload: ManufacturingEventPayload;
}

export type ManufacturingEventType =
  | 'WORK_ORDER_CREATED'
  | 'PRODUCTION_STARTED'
  | 'PRODUCTION_COMPLETED'
  | 'QC_PASSED'
  | 'QC_FAILED'
  | 'EQUIPMENT_ALERT'
  | 'MAINTENANCE_DUE'
  | 'MAINTENANCE_COMPLETED'
  | 'INVENTORY_LOW'
  | 'BATCH_COMPLETED';

export interface ManufacturingEventPayload {
  workOrderId?: string;
  productId?: string;
  productName?: string;
  batchNumber?: string;
  machineId?: string;
  machineName?: string;
  quantity?: number;
  unit?: string;
  qualityScore?: number;
  defectCount?: number;
  defectTypes?: string[];
  [key: string]: unknown;
}

// ===========================================
// Common Types
// ===========================================

export interface GeoPosition {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  timestamp?: Date;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  coordinates?: GeoPosition;
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  unit?: string;
  weight?: number;
  weightUnit?: string;
}

// ===========================================
// Event Processing
// ===========================================

export interface ProcessedEvent {
  originalEvent: ApexEvent;
  processedAt: Date;
  processingDurationMs: number;
  journeyId: string;
  milestoneTriggered?: string;
  alertsGenerated?: string[];
  errors?: string[];
}

export interface EventValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ValidationWarning {
  field: string;
  message: string;
  code: string;
}
