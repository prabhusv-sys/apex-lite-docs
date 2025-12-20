/**
 * APEX Lite - Alert DTOs
 */

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsObject,
  IsDateString,
  IsUUID,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum AlertSeverityEnum {
  INFO = 'INFO',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
}

export enum AlertStatusEnum {
  NEW = 'NEW',
  ACKNOWLEDGED = 'ACKNOWLEDGED',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  ESCALATED = 'ESCALATED',
  SUPPRESSED = 'SUPPRESSED',
}

export class CreateAlertDto {
  @ApiProperty({ example: 'uuid-of-tenant' })
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @ApiProperty({ example: 'uuid-of-journey' })
  @IsUUID()
  @IsNotEmpty()
  journeyId: string;

  @ApiPropertyOptional({ example: 'uuid-of-event' })
  @IsOptional()
  @IsUUID()
  eventId?: string;

  @ApiPropertyOptional({ example: 'rule-001' })
  @IsOptional()
  @IsString()
  ruleId?: string;

  @ApiProperty({ enum: AlertSeverityEnum, example: 'WARNING' })
  @IsEnum(AlertSeverityEnum)
  severity: AlertSeverityEnum;

  @ApiProperty({ example: 'Vessel Delay Detected' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Vessel MSC Oscar is delayed by 4 hours' })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  details?: Record<string, unknown>;
}

export class UpdateAlertDto {
  @ApiPropertyOptional({ enum: AlertStatusEnum })
  @IsOptional()
  @IsEnum(AlertStatusEnum)
  status?: AlertStatusEnum;

  @ApiPropertyOptional({ enum: AlertSeverityEnum })
  @IsOptional()
  @IsEnum(AlertSeverityEnum)
  severity?: AlertSeverityEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  message?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  details?: Record<string, unknown>;
}

export class AcknowledgeAlertDto {
  @ApiProperty({ example: 'user-123' })
  @IsString()
  @IsNotEmpty()
  acknowledgedBy: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  note?: string;
}

export class ResolveAlertDto {
  @ApiProperty({ example: 'user-123' })
  @IsString()
  @IsNotEmpty()
  resolvedBy: string;

  @ApiProperty({ example: 'Issue resolved after investigation' })
  @IsString()
  @IsNotEmpty()
  resolution: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  rootCause?: string;
}

export class EscalateAlertDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  reason?: string;
}

export class SuppressAlertDto {
  @ApiProperty({ example: '2025-12-20T10:00:00Z' })
  @IsDateString()
  suppressUntil: string;

  @ApiProperty({ example: 'Known issue' })
  @IsString()
  @IsNotEmpty()
  reason: string;
}

export class AlertListQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tenantId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  journeyId?: string;

  @ApiPropertyOptional({ enum: AlertSeverityEnum })
  @IsOptional()
  @IsEnum(AlertSeverityEnum)
  severity?: AlertSeverityEnum;

  @ApiPropertyOptional({ enum: AlertStatusEnum })
  @IsOptional()
  @IsEnum(AlertStatusEnum)
  status?: AlertStatusEnum;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}

export class AlertResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  tenantId: string;

  @ApiProperty()
  journeyId: string;

  @ApiProperty()
  severity: AlertSeverityEnum;

  @ApiProperty()
  status: AlertStatusEnum;

  @ApiProperty()
  title: string;

  @ApiProperty()
  message: string;

  @ApiProperty()
  createdAt: Date;
}
