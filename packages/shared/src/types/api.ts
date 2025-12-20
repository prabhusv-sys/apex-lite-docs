/**
 * APEX Lite - API Types
 * Common API request/response types
 */

// ===========================================
// API Response Wrapper
// ===========================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ApiMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  stack?: string;
}

export interface ApiMeta {
  requestId: string;
  timestamp: string;
  duration?: number;
  pagination?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ===========================================
// Pagination
// ===========================================

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ===========================================
// Common Query Params
// ===========================================

export interface DateRangeParams {
  from?: string;
  to?: string;
}

export interface SearchParams {
  q?: string;
  fields?: string[];
}

// ===========================================
// Authentication
// ===========================================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
  user: UserInfo;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface UserInfo {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  permissions: string[];
}

export type UserRole = 'ADMIN' | 'MANAGER' | 'OPERATOR' | 'VIEWER';

// ===========================================
// Tenant
// ===========================================

export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  settings: TenantSettings;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TenantSettings {
  timezone: string;
  dateFormat: string;
  locale: string;
  features: Record<string, boolean>;
  branding?: TenantBranding;
}

export interface TenantBranding {
  primaryColor?: string;
  logo?: string;
  favicon?: string;
}

// ===========================================
// Industry
// ===========================================

export interface Industry {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  description?: string;
  config: IndustryConfig;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IndustryConfig {
  entityTypes: string[];
  eventTypes: string[];
  journeyTypes: string[];
  customFields?: CustomFieldDefinition[];
}

export interface CustomFieldDefinition {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'array' | 'object';
  required?: boolean;
  defaultValue?: unknown;
  validation?: Record<string, unknown>;
}

// ===========================================
// Webhooks
// ===========================================

export interface WebhookConfig {
  id: string;
  tenantId: string;
  name: string;
  url: string;
  secret?: string;
  events: string[];
  headers?: Record<string, string>;
  isActive: boolean;
  retryPolicy: RetryPolicy;
  createdAt: Date;
  updatedAt: Date;
}

export interface RetryPolicy {
  maxRetries: number;
  initialDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
}

export interface WebhookDelivery {
  id: string;
  webhookId: string;
  eventType: string;
  payload: Record<string, unknown>;
  response?: {
    statusCode: number;
    body?: string;
  };
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  attempts: number;
  lastAttemptAt?: Date;
  nextRetryAt?: Date;
  createdAt: Date;
}

// ===========================================
// Health Check
// ===========================================

export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  uptime: number;
  timestamp: string;
  services: ServiceHealth[];
}

export interface ServiceHealth {
  name: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  latencyMs?: number;
  message?: string;
}
