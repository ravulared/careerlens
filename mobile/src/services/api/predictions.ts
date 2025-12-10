/**
 * PREDICTIONS API ENDPOINTS
 * 
 * Functions to fetch AI-generated predictions from the ML service.
 * Handles requests for future year projections.
 * 
 * Why in services/api/: Separates prediction API calls from other endpoints.
 * Predictions come from ML service, so they're handled separately.
 */

import { apiClient } from './client';

export const getPredictions = async (departmentId: string, years: number[]) => {
  // Fetch AI predictions for specific department and years
};

