/**
 * APEX Lite - Alerts Controller
 */

import { Controller, Get, Post, Put, Delete, Body, Param, Query, ParseUUIDPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AlertsService } from './alerts.service';
import { CreateAlertDto, UpdateAlertDto, AlertListQueryDto, AcknowledgeAlertDto, ResolveAlertDto, EscalateAlertDto, SuppressAlertDto } from './dto/alert.dto';

@ApiTags('alerts')
@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new alert' })
  async create(@Body() dto: CreateAlertDto) {
    return { success: true, data: await this.alertsService.create(dto) };
  }

  @Get()
  @ApiOperation({ summary: 'List alerts with filtering' })
  async findAll(@Query() query: AlertListQueryDto) {
    const result = await this.alertsService.findAll(query);
    return { success: true, data: result.alerts, meta: { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages } };
  }

  @Get('active/:tenantId')
  @ApiOperation({ summary: 'Get active alerts for tenant' })
  async getActive(@Param('tenantId') tenantId: string) {
    return { success: true, data: await this.alertsService.getActive(tenantId) };
  }

  @Get('stats/:tenantId')
  @ApiOperation({ summary: 'Get alert statistics' })
  async getStats(@Param('tenantId') tenantId: string) {
    return { success: true, data: await this.alertsService.getStats(tenantId) };
  }

  @Get('journey/:journeyId')
  @ApiOperation({ summary: 'Get alerts for journey' })
  async findByJourney(@Param('journeyId', ParseUUIDPipe) journeyId: string) {
    return { success: true, data: await this.alertsService.findByJourneyId(journeyId) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get alert by ID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return { success: true, data: await this.alertsService.findOne(id) };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update alert' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateAlertDto) {
    return { success: true, data: await this.alertsService.update(id, dto) };
  }

  @Post(':id/acknowledge')
  @ApiOperation({ summary: 'Acknowledge alert' })
  async acknowledge(@Param('id', ParseUUIDPipe) id: string, @Body() dto: AcknowledgeAlertDto) {
    return { success: true, data: await this.alertsService.acknowledge(id, dto) };
  }

  @Post(':id/resolve')
  @ApiOperation({ summary: 'Resolve alert' })
  async resolve(@Param('id', ParseUUIDPipe) id: string, @Body() dto: ResolveAlertDto) {
    return { success: true, data: await this.alertsService.resolve(id, dto) };
  }

  @Post(':id/escalate')
  @ApiOperation({ summary: 'Escalate alert' })
  async escalate(@Param('id', ParseUUIDPipe) id: string, @Body() dto: EscalateAlertDto) {
    return { success: true, data: await this.alertsService.escalate(id, dto) };
  }

  @Post(':id/suppress')
  @ApiOperation({ summary: 'Suppress alert' })
  async suppress(@Param('id', ParseUUIDPipe) id: string, @Body() dto: SuppressAlertDto) {
    return { success: true, data: await this.alertsService.suppress(id, dto) };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete alert' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.alertsService.remove(id);
  }
}
