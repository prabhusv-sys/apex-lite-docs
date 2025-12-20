/**
 * APEX Lite API - Environment Validation
 * Joi schema for validating environment variables
 */

import * as Joi from 'joi';

export const validationSchema = Joi.object({
  // Node environment
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  // Application
  APP_NAME: Joi.string().default('apex-lite'),
  APP_PORT: Joi.number().default(3000),
  APP_URL: Joi.string().default('http://localhost:3000'),

  // PostgreSQL
  POSTGRES_HOST: Joi.string().default('localhost'),
  POSTGRES_PORT: Joi.number().default(5432),
  POSTGRES_USER: Joi.string().default('apex'),
  POSTGRES_PASSWORD: Joi.string().default('ApexSecure2024!'),
  POSTGRES_DB: Joi.string().default('apex_lite'),
  POSTGRES_SSL: Joi.boolean().default(false),

  // MongoDB
  MONGODB_URL: Joi.string().optional(),

  // Redis
  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
  REDIS_PASSWORD: Joi.string().optional(),

  // Elasticsearch
  ELASTICSEARCH_URL: Joi.string().default('http://localhost:9200'),

  // Kafka
  KAFKA_BROKERS: Joi.string().default('localhost:9092'),
  KAFKA_CLIENT_ID: Joi.string().default('apex-lite-api'),
  KAFKA_GROUP_ID: Joi.string().default('apex-lite-api-group'),

  // JWT
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('24h'),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),

  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: Joi.number().default(60000),
  RATE_LIMIT_MAX_REQUESTS: Joi.number().default(100),

  // Logging
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'log', 'debug', 'verbose')
    .default('debug'),
  LOG_FORMAT: Joi.string().valid('pretty', 'json').default('pretty'),
});
