/**
 * APEX Lite - Event DTOs
 * Data Transfer Objects for Event API
 */

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsObject,
  IsDateString,
  IsUUID,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EventMetadataDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  correlationId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  causationId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

export class CreateEventDto {
  @ApiProperty({ example: 'demo' })
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @ApiProperty({ example: 'VESSEL_DEPARTURE' })
  @IsString()
  @IsNotEmpty()
  eventType: string;

  @ApiProperty({ example: 'ais-feed' })
  @IsString()
  @IsNotEmpty()
  source: string;

  @ApiProperty({ example: '2025-12-19T10:00:00Z' })
  @IsDateString()
  timestamp: string;

  @ApiPropertyOptional({ example: 'uuid-of-journey' })
  @IsOptional()
  @IsUUID()
  journeyId?: string;

  @ApiProperty({
    example: {
      vesselId: 'VESSEL-001',
      vesselName: 'MSC Oscar',
      imo: '9703291',
      portCode: 'SGSIN',
      portName: 'Singapore',
    },
  })
  @IsObject()
  @IsNotEmpty()
  payload: Record<string, unknown>;

  @ApiPropertyOptional()
  @IsOptional()
  @ValidateNested()
  @Type(() => EventMetadataDto)
  metadata?: EventMetadataDto;
}

export class EventResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  tenantId: string;

  @ApiProperty()
  eventType: string;

  @ApiProperty()
  source: string;

  @ApiProperty()
  timestamp: Date;

  @ApiProperty()
  receivedAt: Date;

  @ApiPropertyOptional()
  journeyId?: string;

  @ApiProperty()
  payload: Record<string, unknown>;

  @ApiProperty()
  processed: boolean;

  @ApiProperty()
  createdAt: Date;
}

export class EventListQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tenantId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  journeyId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  eventType?: string;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}
