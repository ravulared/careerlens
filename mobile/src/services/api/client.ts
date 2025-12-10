/**
 * API CLIENT SETUP
 * 
 * Centralized API client configuration.
 * Sets up base URL, headers, interceptors, and error handling.
 * All API calls go through this client for consistency.
 * 
 * Why in services/api/: API-related code is separated from UI components.
 * This keeps network logic organized and makes it easy to change API endpoints.
 */

// API client configuration will go here
// Will use fetch or axios for HTTP requests

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const apiClient = {
  // API client methods will be implemented here
};

