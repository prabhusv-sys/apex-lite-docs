import { Controller, Get, Post, Put, Delete, Body, Param, Query, ParseUUIDPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EntitiesService } from './entities.service';
import { CreateEntityDto, UpdateEntityDto, EntityListQueryDto } from './dto/entity.dto';

@ApiTags('entities')
@Controller('entities')
export class EntitiesController {
  constructor(private readonly entitiesService: EntitiesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new business entity' })
  async create(@Body() dto: CreateEntityDto) {
    return { success: true, data: await this.entitiesService.create(dto) };
  }

  @Get()
  @ApiOperation({ summary: 'List entities with filtering' })
  async findAll(@Query() query: EntityListQueryDto) {
    const result = await this.entitiesService.findAll(query);
    return { success: true, data: result.entities, meta: { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages } };
  }

  @Get('industry/:industryId')
  @ApiOperation({ summary: 'Get all entities for an industry' })
  async getByIndustry(@Param('industryId', ParseUUIDPipe) industryId: string) {
    return { success: true, data: await this.entitiesService.getByIndustry(industryId) };
  }

  @Get('industry/:industryId/types')
  @ApiOperation({ summary: 'Get entity types for an industry' })
  async getEntityTypes(@Param('industryId', ParseUUIDPipe) industryId: string) {
    return { success: true, data: await this.entitiesService.getEntityTypes(industryId) };
  }

  @Get('industry/:industryId/stats')
  @ApiOperation({ summary: 'Get entity statistics for an industry' })
  async getStats(@Param('industryId', ParseUUIDPipe) industryId: string) {
    return { success: true, data: await this.entitiesService.getStats(industryId) };
  }

  @Get('lookup/:industryId/:entityType/:externalId')
  @ApiOperation({ summary: 'Find entity by external ID' })
  async findByExternalId(
    @Param('industryId', ParseUUIDPipe) industryId: string,
    @Param('entityType') entityType: string,
    @Param('externalId') externalId: string,
  ) {
    return { success: true, data: await this.entitiesService.findByExternalId(industryId, externalId, entityType) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get entity by ID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return { success: true, data: await this.entitiesService.findOne(id) };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update entity' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEntityDto) {
    return { success: true, data: await this.entitiesService.update(id, dto) };
  }

  @Post(':id/archive')
  @ApiOperation({ summary: 'Archive entity' })
  async archive(@Param('id', ParseUUIDPipe) id: string) {
    return { success: true, data: await this.entitiesService.archive(id) };
  }

  @Post(':id/activate')
  @ApiOperation({ summary: 'Activate entity' })
  async activate(@Param('id', ParseUUIDPipe) id: string) {
    return { success: true, data: await this.entitiesService.activate(id) };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete entity' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.entitiesService.remove(id);
  }
}
