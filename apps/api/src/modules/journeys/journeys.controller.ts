/**
 * APEX Lite - Journeys Controller
 * API endpoints for journey management
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { JourneysService } from './journeys.service';
import {
  CreateJourneyDto,
  UpdateJourneyDto,
  JourneyListQueryDto,
  CompleteMilestoneDto,
} from './dto/journey.dto';

@ApiTags('journeys')
@Controller('journeys')
export class JourneysController {
  constructor(private readonly journeysService: JourneysService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new journey' })
  @ApiBody({ type: CreateJourneyDto })
  @ApiResponse({ status: 201, description: 'Journey created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 404, description: 'Journey type not found' })
  async create(@Body() createJourneyDto: CreateJourneyDto) {
    const journey = await this.journeysService.create(createJourneyDto);
    return {
      success: true,
      data: journey,
    };
  }

  @Get()
  @ApiOperation({ summary: 'List journeys with filtering' })
  @ApiResponse({ status: 200, description: 'List of journeys' })
  async findAll(@Query() query: JourneyListQueryDto) {
    const result = await this.journeysService.findAll(query);
    return {
      success: true,
      data: result.journeys,
      meta: {
        total: result.total,
        page: result.page,
        pageSize: result.pageSize,
        totalPages: result.totalPages,
      },
    };
  }

  @Get('stats/:tenantId')
  @ApiOperation({ summary: 'Get journey statistics for a tenant' })
  @ApiParam({ name: 'tenantId', description: 'Tenant ID' })
  @ApiResponse({ status: 200, description: 'Journey statistics' })
  async getStats(@Param('tenantId', ParseUUIDPipe) tenantId: string) {
    const stats = await this.journeysService.getStats(tenantId);
    return {
      success: true,
      data: stats,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get journey by ID' })
  @ApiParam({ name: 'id', description: 'Journey UUID' })
  @ApiResponse({ status: 200, description: 'Journey details' })
  @ApiResponse({ status: 404, description: 'Journey not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const journey = await this.journeysService.findOne(id);
    return {
      success: true,
      data: journey,
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update journey' })
  @ApiParam({ name: 'id', description: 'Journey UUID' })
  @ApiBody({ type: UpdateJourneyDto })
  @ApiResponse({ status: 200, description: 'Journey updated' })
  @ApiResponse({ status: 404, description: 'Journey not found' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateJourneyDto: UpdateJourneyDto,
  ) {
    const journey = await this.journeysService.update(id, updateJourneyDto);
    return {
      success: true,
      data: journey,
    };
  }

  @Post(':id/milestones/complete')
  @ApiOperation({ summary: 'Complete a milestone' })
  @ApiParam({ name: 'id', description: 'Journey UUID' })
  @ApiBody({ type: CompleteMilestoneDto })
  @ApiResponse({ status: 200, description: 'Milestone completed' })
  @ApiResponse({ status: 404, description: 'Journey not found' })
  async completeMilestone(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CompleteMilestoneDto,
  ) {
    const journey = await this.journeysService.completeMilestone(id, dto);
    return {
      success: true,
      data: journey,
    };
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel journey' })
  @ApiParam({ name: 'id', description: 'Journey UUID' })
  @ApiResponse({ status: 200, description: 'Journey cancelled' })
  @ApiResponse({ status: 404, description: 'Journey not found' })
  async cancel(@Param('id', ParseUUIDPipe) id: string) {
    const journey = await this.journeysService.cancel(id);
    return {
      success: true,
      data: journey,
    };
  }

  @Post(':id/complete')
  @ApiOperation({ summary: 'Mark journey as completed' })
  @ApiParam({ name: 'id', description: 'Journey UUID' })
  @ApiResponse({ status: 200, description: 'Journey completed' })
  @ApiResponse({ status: 404, description: 'Journey not found' })
  async complete(@Param('id', ParseUUIDPipe) id: string) {
    const journey = await this.journeysService.complete(id);
    return {
      success: true,
      data: journey,
    };
  }
}
