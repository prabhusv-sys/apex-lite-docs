import { IsString, IsNotEmpty, IsOptional, IsObject, IsUUID, IsEnum, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum EntityStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export class CreateEntityDto {
  @ApiProperty({ example: 'uuid-of-industry' })
  @IsUUID()
  @IsNotEmpty()
  industryId: string;

  @ApiProperty({ example: 'IMO-9703291' })
  @IsString()
  @IsNotEmpty()
  externalId: string;

  @ApiProperty({ example: 'VESSEL' })
  @IsString()
  @IsNotEmpty()
  entityType: string;

  @ApiPropertyOptional({ example: 'MSC Oscar' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ enum: EntityStatusEnum, default: 'ACTIVE' })
  @IsOptional()
  @IsEnum(EntityStatusEnum)
  status?: EntityStatusEnum;

  @ApiPropertyOptional({ example: { imo: '9703291', flag: 'Panama' } })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

  @ApiPropertyOptional({ example: ['container', 'mega-vessel'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

export class UpdateEntityDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ enum: EntityStatusEnum })
  @IsOptional()
  @IsEnum(EntityStatusEnum)
  status?: EntityStatusEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

export class EntityListQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  industryId?: string;

  @ApiPropertyOptional({ example: 'VESSEL' })
  @IsOptional()
  @IsString()
  entityType?: string;

  @ApiPropertyOptional({ enum: EntityStatusEnum })
  @IsOptional()
  @IsEnum(EntityStatusEnum)
  status?: EntityStatusEnum;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}
