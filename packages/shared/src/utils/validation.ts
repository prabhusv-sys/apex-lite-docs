/**
 * APEX Lite - Validation Utilities
 * Common validation helper functions
 */

import { ValidationError, ValidationWarning, EventValidationResult } from '../types/events.js';

/**
 * Create a validation result
 */
export function createValidationResult(
  errors: ValidationError[] = [],
  warnings: ValidationWarning[] = []
): EventValidationResult {
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Create a validation error
 */
export function validationError(
  field: string,
  message: string,
  code: string = 'VALIDATION_ERROR'
): ValidationError {
  return { field, message, code };
}

/**
 * Create a validation warning
 */
export function validationWarning(
  field: string,
  message: string,
  code: string = 'VALIDATION_WARNING'
): ValidationWarning {
  return { field, message, code };
}

/**
 * Check if a value is a non-empty string
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Check if a value is a valid UUID
 */
export function isValidUUID(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(value);
}

/**
 * Check if a value is a valid email
 */
export function isValidEmail(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

/**
 * Check if a value is a valid URL
 */
export function isValidUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if a value is a valid ISO date string
 */
export function isValidISODate(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const date = new Date(value);
  return !isNaN(date.getTime()) && value.includes('T');
}

/**
 * Check if a value is a positive number
 */
export function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && value > 0;
}

/**
 * Check if a value is within a range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Check if a value is one of the allowed values
 */
export function isOneOf<T>(value: unknown, allowed: T[]): value is T {
  return allowed.includes(value as T);
}

/**
 * Validate required fields exist in an object
 */
export function validateRequired(
  obj: Record<string, unknown>,
  fields: string[]
): ValidationError[] {
  const errors: ValidationError[] = [];
  for (const field of fields) {
    if (obj[field] === undefined || obj[field] === null) {
      errors.push(validationError(field, `${field} is required`, 'REQUIRED'));
    }
  }
  return errors;
}

/**
 * Validate field types in an object
 */
export function validateTypes(
  obj: Record<string, unknown>,
  schema: Record<string, 'string' | 'number' | 'boolean' | 'object' | 'array'>
): ValidationError[] {
  const errors: ValidationError[] = [];
  
  for (const [field, expectedType] of Object.entries(schema)) {
    const value = obj[field];
    if (value === undefined || value === null) continue;
    
    let valid = false;
    switch (expectedType) {
      case 'string':
        valid = typeof value === 'string';
        break;
      case 'number':
        valid = typeof value === 'number' && !isNaN(value);
        break;
      case 'boolean':
        valid = typeof value === 'boolean';
        break;
      case 'object':
        valid = typeof value === 'object' && !Array.isArray(value);
        break;
      case 'array':
        valid = Array.isArray(value);
        break;
    }
    
    if (!valid) {
      errors.push(
        validationError(field, `${field} must be of type ${expectedType}`, 'INVALID_TYPE')
      );
    }
  }
  
  return errors;
}

/**
 * Sanitize a string (trim and remove dangerous characters)
 */
export function sanitizeString(value: string): string {
  return value
    .trim()
    .replace(/[<>]/g, '') // Remove angle brackets
    .slice(0, 10000); // Limit length
}

/**
 * Sanitize an object by trimming all string values
 */
export function sanitizeObject<T extends Record<string, unknown>>(obj: T): T {
  const result = { ...obj };
  for (const [key, value] of Object.entries(result)) {
    if (typeof value === 'string') {
      (result as Record<string, unknown>)[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      (result as Record<string, unknown>)[key] = sanitizeObject(
        value as Record<string, unknown>
      );
    }
  }
  return result;
}
