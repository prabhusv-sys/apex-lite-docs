/**
 * APEX Lite API Gateway
 * Main application entry point
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger documentation
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('APEX Lite API')
      .setDescription('Advanced Platform for Enterprise Excellence - API Documentation')
      .setVersion('0.1.0')
      .addBearerAuth()
      .addTag('health', 'Health check endpoints')
      .addTag('auth', 'Authentication endpoints')
      .addTag('events', 'Event management')
      .addTag('journeys', 'Journey tracking')
      .addTag('alerts', 'Alert management')
      .addTag('entities', 'Entity management')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
    
    logger.log('Swagger documentation available at /docs');
  }

  // Start server
  const port = process.env.APP_PORT || 3000;
  await app.listen(port);

  logger.log(`🚀 APEX Lite API running on port ${port}`);
  logger.log(`📚 API docs: http://localhost:${port}/docs`);
}

bootstrap();
