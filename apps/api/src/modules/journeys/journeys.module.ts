/**
 * APEX Lite - Journeys Module
 * Journey tracking and lifecycle management
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Journey } from '../../entities/journey.entity';
import { JourneyType } from '../../entities/journey-type.entity';
import { JourneysController } from './journeys.controller';
import { JourneysService } from './journeys.service';

@Module({
  imports: [TypeOrmModule.forFeature([Journey, JourneyType])],
  controllers: [JourneysController],
  providers: [JourneysService],
  exports: [JourneysService],
})
export class JourneysModule {}
