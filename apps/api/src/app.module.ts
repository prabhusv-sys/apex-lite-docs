import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import configuration from './config/configuration';
import { validationSchema } from './config/validation';

import { Tenant } from './entities/tenant.entity';
import { Industry } from './entities/industry.entity';
import { JourneyType } from './entities/journey-type.entity';
import { BusinessEntity } from './entities/business-entity.entity';
import { Journey } from './entities/journey.entity';
import { Event } from './entities/event.entity';
import { Alert } from './entities/alert.entity';
import { User } from './entities/user.entity';

import { seedDatabase } from './database/seed';

import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { EventsModule } from './modules/events/events.module';
import { JourneysModule } from './modules/journeys/journeys.module';
import { AlertsModule } from './modules/alerts/alerts.module';
import { EntitiesModule } from './modules/entities/entities.module';

const entities = [
  Tenant,
  Industry,
  JourneyType,
  BusinessEntity,
  Journey,
  Event,
  Alert,
  User,
];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
      envFilePath: ['.env.local', '.env'],
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('database.host'),
        port: configService.get('database.port'),
        username: configService.get('database.username'),
        password: configService.get('database.password'),
        database: configService.get('database.database'),
        entities: entities,
        synchronize: configService.get('nodeEnv') === 'development',
        logging: configService.get('nodeEnv') === 'development',
        ssl: configService.get('database.ssl') ? { rejectUnauthorized: false } : false,
      }),
      inject: [ConfigService],
    }),

    TypeOrmModule.forFeature(entities),

    HealthModule,
    AuthModule,
    EventsModule,
    JourneysModule,
    AlertsModule,
    EntitiesModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  async onModuleInit() {
    if (process.env.NODE_ENV === 'development') {
      await seedDatabase(this.dataSource);
    }
  }
}
