/**
 * APEX Lite - Alert Types
 * Alert and notification definitions
 */

// ===========================================
// Alert Severity & Status
// ===========================================

export type AlertSeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export type AlertStatus = 
  | 'NEW' 
  | 'ACKNOWLEDGED' 
  | 'IN_PROGRESS'
  | 'RESOLVED' 
  | 'ESCALATED'
  | 'SUPPRESSED';

// ===========================================
// Alert Core Types
// ===========================================

export interface Alert {
  id: string;
  tenantId: string;
  journeyId: string;
  eventId?: string;
  ruleId: string;
  severity: AlertSeverity;
  status: AlertStatus;
  title: string;
  message: string;
  details?: Record<string, unknown>;
  acknowledgedBy?: string;
  acknowledgedAt?: Date;
  resolvedBy?: string;
  resolvedAt?: Date;
  escalatedAt?: Date;
  escalationLevel: number;
  suppressedUntil?: Date;
  notificationsSent: NotificationRecord[];
  createdAt: Date;
  updatedAt: Date;
}

// ===========================================
// Alert Rules
// ===========================================

export interface AlertRule {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  isActive: boolean;
  severity: AlertSeverity;
  condition: AlertCondition;
  throttle?: ThrottleConfig;
  escalation?: EscalationConfig;
  notifications: NotificationConfig[];
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AlertCondition {
  type: AlertConditionType;
  field?: string;
  operator?: string;
  value?: unknown;
  children?: AlertCondition[];
}

export type AlertConditionType =
  | 'EVENT_TYPE'
  | 'FIELD_VALUE'
  | 'HEALTH_SCORE'
  | 'SLA_BREACH'
  | 'MILESTONE_DELAY'
  | 'JOURNEY_STATUS'
  | 'TIME_BASED'
  | 'AND'
  | 'OR'
  | 'NOT';

// ===========================================
// Throttle & Escalation
// ===========================================

export interface ThrottleConfig {
  enabled: boolean;
  maxAlerts: number;
  windowMinutes: number;
  groupBy?: string[];
}

export interface EscalationConfig {
  enabled: boolean;
  levels: EscalationLevel[];
}

export interface EscalationLevel {
  level: number;
  delayMinutes: number;
  notifications: NotificationConfig[];
}

// ===========================================
// Notifications
// ===========================================

export interface NotificationConfig {
  channel: NotificationChannel;
  recipients: string[];
  template?: string;
  options?: Record<string, unknown>;
}

export type NotificationChannel = 
  | 'EMAIL' 
  | 'SMS' 
  | 'SLACK' 
  | 'WEBHOOK' 
  | 'PUSH'
  | 'IN_APP';

export interface NotificationRecord {
  id: string;
  channel: NotificationChannel;
  recipient: string;
  sentAt: Date;
  status: NotificationStatus;
  errorMessage?: string;
}

export type NotificationStatus = 
  | 'PENDING' 
  | 'SENT' 
  | 'DELIVERED' 
  | 'FAILED'
  | 'BOUNCED';

// ===========================================
// Notification Templates
// ===========================================

export interface NotificationTemplate {
  id: string;
  tenantId: string;
  name: string;
  channel: NotificationChannel;
  subject?: string;
  body: string;
  variables: string[];
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ===========================================
// Alert Queries
// ===========================================

export interface AlertFilter {
  tenantId?: string;
  journeyId?: string;
  ruleId?: string;
  severity?: AlertSeverity | AlertSeverity[];
  status?: AlertStatus | AlertStatus[];
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
}

export interface AlertSortOptions {
  field: 'createdAt' | 'severity' | 'status';
  order: 'asc' | 'desc';
}

export interface AlertPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AlertListResponse {
  alerts: Alert[];
  pagination: AlertPagination;
}

// ===========================================
// Alert Actions
// ===========================================

export interface AcknowledgeAlertInput {
  alertId: string;
  userId: string;
  note?: string;
}

export interface ResolveAlertInput {
  alertId: string;
  userId: string;
  resolution: string;
  rootCause?: string;
}

export interface SuppressAlertInput {
  alertId: string;
  userId: string;
  suppressUntil: Date;
  reason: string;
}

// ===========================================
// Alert Statistics
// ===========================================

export interface AlertStats {
  tenantId: string;
  period: {
    from: Date;
    to: Date;
  };
  totals: {
    total: number;
    new: number;
    acknowledged: number;
    resolved: number;
    escalated: number;
  };
  bySeverity: {
    info: number;
    warning: number;
    critical: number;
  };
  avgResolutionTimeMinutes: number;
  topRules: {
    ruleId: string;
    ruleName: string;
    count: number;
  }[];
}
