/**
 * APP CONSTANTS
 * 
 * Constant values used throughout the app (API endpoints, default values, etc.).
 * Centralized constants make it easy to update values in one place.
 * 
 * Why in utils/: App-wide constants in one place.
 * Makes configuration management easier.
 */

export const CURRENT_YEAR = new Date().getFullYear();
export const HISTORICAL_YEARS = 5;
export const PREDICTION_YEARS = 5;

export const ENGINEERING_DEPARTMENTS = [
  'CSE',
  'ECE',
  'Mechanical',
  'Electrical',
  'Civil',
  'Chemical',
] as const;

