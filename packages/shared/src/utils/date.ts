/**
 * APEX Lite - Date Utilities
 * Common date/time helper functions
 */

import { Duration } from '../types/journeys.js';

/**
 * Convert Duration object to milliseconds
 */
export function durationToMs(duration: Duration): number {
  const multipliers = {
    minutes: 60 * 1000,
    hours: 60 * 60 * 1000,
    days: 24 * 60 * 60 * 1000,
    weeks: 7 * 24 * 60 * 60 * 1000,
  };
  return duration.value * multipliers[duration.unit];
}

/**
 * Convert milliseconds to Duration object
 */
export function msToDuration(ms: number, unit: Duration['unit'] = 'hours'): Duration {
  const divisors = {
    minutes: 60 * 1000,
    hours: 60 * 60 * 1000,
    days: 24 * 60 * 60 * 1000,
    weeks: 7 * 24 * 60 * 60 * 1000,
  };
  return {
    value: Math.round(ms / divisors[unit]),
    unit,
  };
}

/**
 * Add duration to a date
 */
export function addDuration(date: Date, duration: Duration): Date {
  return new Date(date.getTime() + durationToMs(duration));
}

/**
 * Subtract duration from a date
 */
export function subtractDuration(date: Date, duration: Duration): Date {
  return new Date(date.getTime() - durationToMs(duration));
}

/**
 * Calculate the difference between two dates in the specified unit
 */
export function dateDiff(
  start: Date,
  end: Date,
  unit: Duration['unit'] = 'hours'
): number {
  const ms = end.getTime() - start.getTime();
  return msToDuration(ms, unit).value;
}

/**
 * Check if a date is past a deadline
 */
export function isPastDeadline(date: Date, deadline: Date): boolean {
  return date.getTime() > deadline.getTime();
}

/**
 * Get percentage of time elapsed between start and deadline
 */
export function getTimeElapsedPercent(
  start: Date,
  deadline: Date,
  current: Date = new Date()
): number {
  const total = deadline.getTime() - start.getTime();
  const elapsed = current.getTime() - start.getTime();
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

/**
 * Format duration as human-readable string
 */
export function formatDuration(duration: Duration): string {
  const { value, unit } = duration;
  const singular = unit.slice(0, -1);
  return `${value} ${value === 1 ? singular : unit}`;
}

/**
 * Format milliseconds as human-readable duration
 */
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  if (ms < 3600000) return `${(ms / 60000).toFixed(1)}m`;
  if (ms < 86400000) return `${(ms / 3600000).toFixed(1)}h`;
  return `${(ms / 86400000).toFixed(1)}d`;
}

/**
 * Get ISO string without milliseconds
 */
export function toISOStringShort(date: Date): string {
  return date.toISOString().split('.')[0] + 'Z';
}

/**
 * Parse ISO string to Date (handles various formats)
 */
export function parseDate(input: string | Date | number): Date {
  if (input instanceof Date) return input;
  if (typeof input === 'number') return new Date(input);
  return new Date(input);
}

/**
 * Check if a date is within a range
 */
export function isWithinRange(date: Date, start: Date, end: Date): boolean {
  const time = date.getTime();
  return time >= start.getTime() && time <= end.getTime();
}

/**
 * Get start of day (midnight)
 */
export function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

/**
 * Get end of day (23:59:59.999)
 */
export function endOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}
