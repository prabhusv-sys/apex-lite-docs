/**
 * APEX Lite - Events Controller
 * API endpoints for event management
 */

import {
  Controller,
  Get,
  Post,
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
import { EventsService } from './events.service';
import {
  CreateEventDto,
  EventResponseDto,
  EventListQueryDto,
} from './dto/event.dto';

@ApiTags('events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  @ApiOperation({ summary: 'Ingest a new event' })
  @ApiBody({ type: CreateEventDto })
  @ApiResponse({
    status: 201,
    description: 'Event created successfully',
    type: EventResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async create(@Body() createEventDto: CreateEventDto) {
    const event = await this.eventsService.create(createEventDto);
    return {
      success: true,
      data: event,
    };
  }

  @Get()
  @ApiOperation({ summary: 'List events with filtering' })
  @ApiResponse({
    status: 200,
    description: 'List of events',
  })
  async findAll(@Query() query: EventListQueryDto) {
    const result = await this.eventsService.findAll(query);
    return {
      success: true,
      data: result.events,
      meta: {
        total: result.total,
        page: result.page,
        pageSize: result.pageSize,
        totalPages: result.totalPages,
      },
    };
  }

  @Get('stats/:tenantId')
  @ApiOperation({ summary: 'Get event statistics for a tenant' })
  @ApiParam({ name: 'tenantId', description: 'Tenant ID' })
  @ApiResponse({
    status: 200,
    description: 'Event statistics',
  })
  async getStats(@Param('tenantId') tenantId: string) {
    const stats = await this.eventsService.getStats(tenantId);
    return {
      success: true,
      data: stats,
    };
  }

  @Get('unprocessed')
  @ApiOperation({ summary: 'Get unprocessed events' })
  @ApiResponse({
    status: 200,
    description: 'List of unprocessed events',
  })
  async getUnprocessed(@Query('limit') limit?: number) {
    const events = await this.eventsService.getUnprocessed(limit || 100);
    return {
      success: true,
      data: events,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get event by ID' })
  @ApiParam({ name: 'id', description: 'Event UUID' })
  @ApiResponse({
    status: 200,
    description: 'Event details',
    type: EventResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Event not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const event = await this.eventsService.findOne(id);
    return {
      success: true,
      data: event,
    };
  }

  @Post(':id/process')
  @ApiOperation({ summary: 'Mark event as processed' })
  @ApiParam({ name: 'id', description: 'Event UUID' })
  @ApiResponse({
    status: 200,
    description: 'Event marked as processed',
  })
  async markProcessed(@Param('id', ParseUUIDPipe) id: string) {
    const event = await this.eventsService.markProcessed(id);
    return {
      success: true,
      data: event,
    };
  }
}
