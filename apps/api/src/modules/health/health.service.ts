/**
 * APEX Lite API - Health Service
 * Health check logic
 */

import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';

export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  timestamp: string;
  uptime: number;
  services?: ServiceHealth[];
}

export interface ServiceHealth {
  name: string;
  status: 'healthy' | 'unhealthy';
  latencyMs?: number;
  message?: string;
}

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);
  private readonly startTime = Date.now();

  constructor(
    private readonly dataSource: DataSource,
  ) {}

  /**
   * Basic health check
   */
  check(): HealthStatus {
    return {
      status: 'healthy',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
    };
  }

  /**
   * Liveness check - is the service running?
   */
  liveness(): { status: string } {
    return { status: 'alive' };
  }

  /**
   * Readiness check - are all dependencies available?
   */
  async readiness(): Promise<HealthStatus> {
    const services: ServiceHealth[] = [];
    let overallStatus: 'healthy' | 'degraded' | 'unhealthy' = 'healthy';

    // Check PostgreSQL
    const pgHealth = await this.checkPostgres();
    services.push(pgHealth);
    if (pgHealth.status === 'unhealthy') {
      overallStatus = 'unhealthy';
    }

    return {
      status: overallStatus,
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      services,
    };
  }

  /**
   * Check PostgreSQL connection
   */
  private async checkPostgres(): Promise<ServiceHealth> {
    const start = Date.now();
    try {
      await this.dataSource.query('SELECT 1');
      return {
        name: 'postgresql',
        status: 'healthy',
        latencyMs: Date.now() - start,
      };
    } catch (error) {
      this.logger.error('PostgreSQL health check failed', error);
      return {
        name: 'postgresql',
        status: 'unhealthy',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
