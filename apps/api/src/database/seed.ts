/**
 * APEX Lite - Database Seed
 * Initial data for development
 */

import { DataSource } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
import { Industry } from '../entities/industry.entity';
import { JourneyType } from '../entities/journey-type.entity';

export async function seedDatabase(dataSource: DataSource): Promise<void> {
  console.log('🌱 Seeding database...');

  const tenantRepo = dataSource.getRepository(Tenant);
  const industryRepo = dataSource.getRepository(Industry);
  const journeyTypeRepo = dataSource.getRepository(JourneyType);

  // Check if already seeded
  const existingTenant = await tenantRepo.findOne({ where: { subdomain: 'demo' } });
  if (existingTenant) {
    console.log('✅ Database already seeded');
    return;
  }

  // Create Demo Tenant
  const tenant = await tenantRepo.save({
    name: 'APEX Demo',
    subdomain: 'demo',
    settings: {
      timezone: 'UTC',
      dateFormat: 'YYYY-MM-DD',
      locale: 'en-US',
      features: {
        alerts: true,
        analytics: true,
        webhooks: true,
      },
    },
    isActive: true,
  });
  console.log('✅ Created tenant:', tenant.name);

  // Create Maritime Industry
  const maritime = await industryRepo.save({
    tenantId: tenant.id,
    code: 'MARITIME',
    name: 'Maritime Operations',
    description: 'Vessel tracking, voyage management, port operations',
    config: {
      entityTypes: ['VESSEL', 'PORT', 'TERMINAL', 'CARGO', 'BOOKING'],
      eventTypes: [
        'VESSEL_DEPARTURE',
        'VESSEL_ARRIVAL',
        'CARGO_LOADED',
        'CARGO_DISCHARGED',
        'ETA_UPDATE',
        'DELAY_REPORTED',
        'PORT_CALL_STARTED',
        'PORT_CALL_ENDED',
        'BERTH_ASSIGNED',
        'BERTH_RELEASED',
      ],
    },
    isActive: true,
  });
  console.log('✅ Created industry:', maritime.name);

  // Create Logistics Industry
  const logistics = await industryRepo.save({
    tenantId: tenant.id,
    code: 'LOGISTICS',
    name: 'Logistics & Supply Chain',
    description: 'Order tracking, delivery management, warehouse operations',
    config: {
      entityTypes: ['ORDER', 'SHIPMENT', 'WAREHOUSE', 'CARRIER', 'CUSTOMER'],
      eventTypes: [
        'ORDER_CREATED',
        'ORDER_CONFIRMED',
        'PICKED',
        'PACKED',
        'SHIPPED',
        'IN_TRANSIT',
        'OUT_FOR_DELIVERY',
        'DELIVERED',
        'DELIVERY_FAILED',
        'RETURNED',
      ],
    },
    isActive: true,
  });
  console.log('✅ Created industry:', logistics.name);

  // Create Maritime Journey Types
  await journeyTypeRepo.save({
    industryId: maritime.id,
    code: 'VOYAGE',
    name: 'Vessel Voyage',
    description: 'Track a vessel from departure to arrival',
    milestones: [
      {
        code: 'DEPARTURE',
        name: 'Vessel Departure',
        order: 1,
        isRequired: true,
        triggerEventTypes: ['VESSEL_DEPARTURE'],
      },
      {
        code: 'IN_TRANSIT',
        name: 'In Transit',
        order: 2,
        isRequired: true,
        triggerEventTypes: ['ETA_UPDATE'],
      },
      {
        code: 'ARRIVAL',
        name: 'Vessel Arrival',
        order: 3,
        isRequired: true,
        triggerEventTypes: ['VESSEL_ARRIVAL'],
      },
      {
        code: 'BERTH_ASSIGNED',
        name: 'Berth Assigned',
        order: 4,
        isRequired: false,
        triggerEventTypes: ['BERTH_ASSIGNED'],
      },
      {
        code: 'CARGO_OPS',
        name: 'Cargo Operations',
        order: 5,
        isRequired: false,
        triggerEventTypes: ['CARGO_LOADED', 'CARGO_DISCHARGED'],
      },
      {
        code: 'COMPLETED',
        name: 'Voyage Completed',
        order: 6,
        isRequired: true,
        triggerEventTypes: ['PORT_CALL_ENDED'],
      },
    ],
    slaConfig: {
      totalDuration: { value: 14, unit: 'days' },
      warningThreshold: 70,
      criticalThreshold: 90,
    },
    healthRules: [
      {
        id: 'delay-warning',
        name: 'Delay Warning',
        condition: { type: 'MILESTONE_DELAY', threshold: 4, unit: 'hours' },
        impact: -20,
        severity: 'medium',
      },
      {
        id: 'delay-critical',
        name: 'Delay Critical',
        condition: { type: 'MILESTONE_DELAY', threshold: 12, unit: 'hours' },
        impact: -40,
        severity: 'critical',
      },
    ],
    isActive: true,
  });
  console.log('✅ Created journey type: Vessel Voyage');

  await journeyTypeRepo.save({
    industryId: maritime.id,
    code: 'PORT_CALL',
    name: 'Port Call',
    description: 'Track vessel operations at a port',
    milestones: [
      {
        code: 'ARRIVAL',
        name: 'Arrival at Port',
        order: 1,
        isRequired: true,
        triggerEventTypes: ['PORT_CALL_STARTED'],
      },
      {
        code: 'BERTHING',
        name: 'Berthing',
        order: 2,
        isRequired: true,
        triggerEventTypes: ['BERTH_ASSIGNED'],
      },
      {
        code: 'CARGO_OPS',
        name: 'Cargo Operations',
        order: 3,
        isRequired: true,
        triggerEventTypes: ['CARGO_LOADED', 'CARGO_DISCHARGED'],
      },
      {
        code: 'DEPARTURE',
        name: 'Departure',
        order: 4,
        isRequired: true,
        triggerEventTypes: ['PORT_CALL_ENDED'],
      },
    ],
    slaConfig: {
      totalDuration: { value: 48, unit: 'hours' },
      warningThreshold: 60,
      criticalThreshold: 85,
    },
    isActive: true,
  });
  console.log('✅ Created journey type: Port Call');

  // Create Logistics Journey Types
  await journeyTypeRepo.save({
    industryId: logistics.id,
    code: 'ORDER_FULFILLMENT',
    name: 'Order Fulfillment',
    description: 'Track order from creation to delivery',
    milestones: [
      {
        code: 'CREATED',
        name: 'Order Created',
        order: 1,
        isRequired: true,
        triggerEventTypes: ['ORDER_CREATED'],
      },
      {
        code: 'CONFIRMED',
        name: 'Order Confirmed',
        order: 2,
        isRequired: true,
        triggerEventTypes: ['ORDER_CONFIRMED'],
      },
      {
        code: 'PICKED',
        name: 'Items Picked',
        order: 3,
        isRequired: true,
        triggerEventTypes: ['PICKED'],
      },
      {
        code: 'PACKED',
        name: 'Items Packed',
        order: 4,
        isRequired: true,
        triggerEventTypes: ['PACKED'],
      },
      {
        code: 'SHIPPED',
        name: 'Shipped',
        order: 5,
        isRequired: true,
        triggerEventTypes: ['SHIPPED'],
      },
      {
        code: 'DELIVERED',
        name: 'Delivered',
        order: 6,
        isRequired: true,
        triggerEventTypes: ['DELIVERED'],
      },
    ],
    slaConfig: {
      totalDuration: { value: 5, unit: 'days' },
      warningThreshold: 60,
      criticalThreshold: 80,
    },
    isActive: true,
  });
  console.log('✅ Created journey type: Order Fulfillment');

  console.log('🎉 Database seeding complete!');
}
