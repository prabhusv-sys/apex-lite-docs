/**
 * APEX Lite - Journey DTOs
 * Data Transfer Objects for Journey API
 */

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsObject,
  IsDateString,
  IsUUID,
  IsEnum,
  IsNumber,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum JourneyStatusEnum {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  DELAYED = 'DELAYED',
  AT_RISK = 'AT_RISK',
  FAILED = 'FAILED',
}

export class CreateJourneyDto {
  @ApiProperty({ example: 'uuid-of-tenant' })
  @IsUUID()
  @IsNotEmpty()
  tenantId: string;

  @ApiProperty({ example: 'uuid-of-journey-type' })
  @IsUUID()
  @IsNotEmpty()
  journeyTypeId: string;

  @ApiPropertyOptional({ example: 'uuid-of-entity' })
  @IsOptional()
  @IsUUID()
  entityId?: string;

  @ApiPropertyOptional({ example: 'VOY-2025-001' })
  @IsOptional()
  @IsString()
  externalReference?: string;

  @ApiProperty({ example: '2025-12-19T10:00:00Z' })
  @IsDateString()
  startTime: string;

  @ApiPropertyOptional({ example: '2025-12-26T10:00:00Z' })
  @IsOptional()
  @IsDateString()
  expectedEndTime?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

export class UpdateJourneyDto {
  @ApiPropertyOptional({ enum: JourneyStatusEnum })
  @IsOptional()
  @IsEnum(JourneyStatusEnum)
  status?: JourneyStatusEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  currentMilestone?: string;

  @ApiPropertyOptional({ example: 85 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  healthScore?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  expectedEndTime?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  actualEndTime?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

export class JourneyListQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  tenantId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  journeyTypeId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  entityId?: string;

  @ApiPropertyOptional({ enum: JourneyStatusEnum })
  @IsOptional()
  @IsEnum(JourneyStatusEnum)
  status?: JourneyStatusEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  healthScoreMin?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  healthScoreMax?: number;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}

export class CompleteMilestoneDto {
  @ApiProperty({ example: 'DEPARTURE' })
  @IsString()
  @IsNotEmpty()
  milestoneCode: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  completedAt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  triggeredBy?: string;
}
