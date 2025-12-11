/**
 * APP CONFIGURATION CONSTANTS
 * 
 * Global configuration constants for the app.
 * API URLs, app settings, etc.
 * 
 * Why in config/: Centralized configuration separate from feature code.
 */

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
export const ML_SERVICE_URL = process.env.EXPO_PUBLIC_ML_SERVICE_URL || 'http://localhost:8000';

export const CURRENT_YEAR = new Date().getFullYear();
export const HISTORICAL_YEARS = 5;
export const PREDICTION_YEARS = 5;

