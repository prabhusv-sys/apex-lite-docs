/**
 * APEX Lite - Journey Types
 * Journey tracking and lifecycle definitions
 */

import { IndustryCode } from './events.js';

// ===========================================
// Journey Status
// ===========================================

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

// ===========================================
// Journey Core Types
// ===========================================

export interface Journey {
  id: string;
  tenantId: string;
  journeyTypeId: string;
  entityId: string;
  externalReference?: string;
  status: JourneyStatus;
  healthScore: number;
  healthStatus: HealthStatus;
  currentMilestone?: string;
  completedMilestones: string[];
  startTime: Date;
  expectedEndTime?: Date;
  actualEndTime?: Date;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface JourneyType {
  id: string;
  industryId: string;
  industryCode: IndustryCode;
  code: string;
  name: string;
  description?: string;
  milestones: MilestoneDefinition[];
  slaConfig: SLAConfig;
  healthRules: HealthRule[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ===========================================
// Milestones
// ===========================================

export interface MilestoneDefinition {
  code: string;
  name: string;
  description?: string;
  order: number;
  isRequired: boolean;
  triggerEventTypes: string[];
  expectedDuration?: Duration;
  slaDeadline?: Duration;
}

export interface MilestoneInstance {
  code: string;
  name: string;
  status: MilestoneStatus;
  triggeredAt?: Date;
  triggeredBy?: string;
  completedAt?: Date;
  expectedAt?: Date;
  slaDeadline?: Date;
  slaBreached: boolean;
}

export type MilestoneStatus = 
  | 'PENDING' 
  | 'IN_PROGRESS' 
  | 'COMPLETED' 
  | 'SKIPPED' 
  | 'FAILED';

// ===========================================
// SLA Configuration
// ===========================================

export interface SLAConfig {
  totalDuration?: Duration;
  milestoneDeadlines: Record<string, Duration>;
  warningThreshold: number; // percentage
  criticalThreshold: number; // percentage
}

export interface Duration {
  value: number;
  unit: 'minutes' | 'hours' | 'days' | 'weeks';
}

// ===========================================
// Health Scoring
// ===========================================

export interface HealthRule {
  id: string;
  name: string;
  description?: string;
  condition: HealthCondition;
  impact: number; // -100 to +100
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface HealthCondition {
  type: HealthConditionType;
  field?: string;
  operator?: ComparisonOperator;
  value?: unknown;
  children?: HealthCondition[];
}

export type HealthConditionType = 
  | 'SLA_BREACH'
  | 'MILESTONE_DELAY'
  | 'EVENT_MISSING'
  | 'FIELD_VALUE'
  | 'TIME_ELAPSED'
  | 'AND'
  | 'OR'
  | 'NOT';

export type ComparisonOperator = 
  | 'eq' | 'neq' 
  | 'gt' | 'gte' 
  | 'lt' | 'lte'
  | 'contains' | 'not_contains'
  | 'in' | 'not_in'
  | 'is_null' | 'is_not_null';

// ===========================================
// Journey Timeline
// ===========================================

export interface JourneyTimeline {
  journeyId: string;
  entries: TimelineEntry[];
  milestones: MilestoneInstance[];
}

export interface TimelineEntry {
  id: string;
  timestamp: Date;
  type: TimelineEntryType;
  title: string;
  description?: string;
  eventId?: string;
  milestoneCode?: string;
  alertId?: string;
  metadata?: Record<string, unknown>;
}

export type TimelineEntryType =
  | 'JOURNEY_STARTED'
  | 'JOURNEY_COMPLETED'
  | 'JOURNEY_CANCELLED'
  | 'EVENT_RECEIVED'
  | 'MILESTONE_STARTED'
  | 'MILESTONE_COMPLETED'
  | 'ALERT_TRIGGERED'
  | 'ALERT_RESOLVED'
  | 'STATUS_CHANGED'
  | 'HEALTH_CHANGED'
  | 'NOTE_ADDED';

// ===========================================
// Journey Queries
// ===========================================

export interface JourneyFilter {
  tenantId?: string;
  journeyTypeId?: string;
  entityId?: string;
  status?: JourneyStatus | JourneyStatus[];
  healthStatus?: HealthStatus | HealthStatus[];
  healthScoreMin?: number;
  healthScoreMax?: number;
  startTimeFrom?: Date;
  startTimeTo?: Date;
  search?: string;
}

export interface JourneySortOptions {
  field: 'startTime' | 'updatedAt' | 'healthScore' | 'status';
  order: 'asc' | 'desc';
}

export interface JourneyPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface JourneyListResponse {
  journeys: Journey[];
  pagination: JourneyPagination;
}

// ===========================================
// Journey Statistics
// ===========================================

export interface JourneyStats {
  tenantId: string;
  period: {
    from: Date;
    to: Date;
  };
  totals: {
    active: number;
    completed: number;
    delayed: number;
    atRisk: number;
    failed: number;
  };
  health: {
    healthy: number;
    warning: number;
    critical: number;
  };
  averages: {
    healthScore: number;
    completionTimeHours: number;
    slaCompliancePercent: number;
  };
  byJourneyType: Record<string, JourneyTypeStats>;
}

export interface JourneyTypeStats {
  journeyTypeId: string;
  journeyTypeName: string;
  count: number;
  avgHealthScore: number;
  avgCompletionTimeHours: number;
  slaCompliancePercent: number;
}
