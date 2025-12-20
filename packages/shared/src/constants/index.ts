/**
 * APEX Lite - Constants
 * Shared constant values
 */

// ===========================================
// Industry Codes
// ===========================================

export const INDUSTRY_CODES = {
  MARITIME: 'MARITIME',
  LOGISTICS: 'LOGISTICS',
  MANUFACTURING: 'MANUFACTURING',
  ENERGY: 'ENERGY',
  FINANCE: 'FINANCE',
} as const;

// ===========================================
// Event Types by Industry
// ===========================================

export const MARITIME_EVENT_TYPES = {
  VESSEL_DEPARTURE: 'VESSEL_DEPARTURE',
  VESSEL_ARRIVAL: 'VESSEL_ARRIVAL',
  CARGO_LOADED: 'CARGO_LOADED',
  CARGO_DISCHARGED: 'CARGO_DISCHARGED',
  ETA_UPDATE: 'ETA_UPDATE',
  DELAY_REPORTED: 'DELAY_REPORTED',
  PORT_CALL_STARTED: 'PORT_CALL_STARTED',
  PORT_CALL_ENDED: 'PORT_CALL_ENDED',
  BERTH_ASSIGNED: 'BERTH_ASSIGNED',
  BERTH_RELEASED: 'BERTH_RELEASED',
} as const;

export const LOGISTICS_EVENT_TYPES = {
  ORDER_CREATED: 'ORDER_CREATED',
  ORDER_CONFIRMED: 'ORDER_CONFIRMED',
  PICKED: 'PICKED',
  PACKED: 'PACKED',
  SHIPPED: 'SHIPPED',
  IN_TRANSIT: 'IN_TRANSIT',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  DELIVERY_FAILED: 'DELIVERY_FAILED',
  RETURNED: 'RETURNED',
} as const;

export const MANUFACTURING_EVENT_TYPES = {
  WORK_ORDER_CREATED: 'WORK_ORDER_CREATED',
  PRODUCTION_STARTED: 'PRODUCTION_STARTED',
  PRODUCTION_COMPLETED: 'PRODUCTION_COMPLETED',
  QC_PASSED: 'QC_PASSED',
  QC_FAILED: 'QC_FAILED',
  EQUIPMENT_ALERT: 'EQUIPMENT_ALERT',
  MAINTENANCE_DUE: 'MAINTENANCE_DUE',
  MAINTENANCE_COMPLETED: 'MAINTENANCE_COMPLETED',
  INVENTORY_LOW: 'INVENTORY_LOW',
  BATCH_COMPLETED: 'BATCH_COMPLETED',
} as const;

// ===========================================
// Entity Types by Industry
// ===========================================

export const MARITIME_ENTITY_TYPES = {
  VESSEL: 'VESSEL',
  PORT: 'PORT',
  TERMINAL: 'TERMINAL',
  CARGO: 'CARGO',
  BOOKING: 'BOOKING',
} as const;

export const LOGISTICS_ENTITY_TYPES = {
  ORDER: 'ORDER',
  SHIPMENT: 'SHIPMENT',
  WAREHOUSE: 'WAREHOUSE',
  CARRIER: 'CARRIER',
  CUSTOMER: 'CUSTOMER',
} as const;

export const MANUFACTURING_ENTITY_TYPES = {
  PRODUCT: 'PRODUCT',
  MACHINE: 'MACHINE',
  BATCH: 'BATCH',
  WORK_ORDER: 'WORK_ORDER',
  LINE: 'LINE',
} as const;

// ===========================================
// Journey Statuses
// ===========================================

export const JOURNEY_STATUSES = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  DELAYED: 'DELAYED',
  AT_RISK: 'AT_RISK',
  FAILED: 'FAILED',
} as const;

// ===========================================
// Alert Severities
// ===========================================

export const ALERT_SEVERITIES = {
  INFO: 'INFO',
  WARNING: 'WARNING',
  CRITICAL: 'CRITICAL',
} as const;

// ===========================================
// Alert Statuses
// ===========================================

export const ALERT_STATUSES = {
  NEW: 'NEW',
  ACKNOWLEDGED: 'ACKNOWLEDGED',
  IN_PROGRESS: 'IN_PROGRESS',
  RESOLVED: 'RESOLVED',
  ESCALATED: 'ESCALATED',
  SUPPRESSED: 'SUPPRESSED',
} as const;

// ===========================================
// Health Thresholds
// ===========================================

export const HEALTH_THRESHOLDS = {
  HEALTHY: 80,
  WARNING: 50,
  CRITICAL: 0,
} as const;

// ===========================================
// Kafka Topics
// ===========================================

export const KAFKA_TOPICS = {
  EVENTS_INBOUND: 'apex.events.inbound',
  EVENTS_PROCESSED: 'apex.events.processed',
  EVENTS_FAILED: 'apex.events.failed',
  ALERTS: 'apex.alerts',
  NOTIFICATIONS: 'apex.notifications',
  JOURNEY_UPDATES: 'apex.journey.updates',
} as const;

// ===========================================
// Redis Keys
// ===========================================

export const REDIS_PREFIXES = {
  SESSION: 'session:',
  JOURNEY_CACHE: 'journey:',
  ENTITY_CACHE: 'entity:',
  RATE_LIMIT: 'ratelimit:',
  LOCK: 'lock:',
  COUNTER: 'counter:',
} as const;

// ===========================================
// API Defaults
// ===========================================

export const API_DEFAULTS = {
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  RATE_LIMIT_WINDOW_MS: 60000,
  RATE_LIMIT_MAX_REQUESTS: 100,
  CACHE_TTL_SECONDS: 300,
} as const;

// ===========================================
// Timeouts
// ===========================================

export const TIMEOUTS = {
  DATABASE_QUERY_MS: 30000,
  KAFKA_PRODUCE_MS: 10000,
  HTTP_REQUEST_MS: 30000,
  LOCK_ACQUIRE_MS: 5000,
} as const;
