/**
 * PREDICTION SERVICE
 * 
 * Business logic for AI predictions.
 * Calls the ML service API to get predictions and processes the results.
 * 
 * Why in services/: Separates prediction business logic from controllers.
 * Services handle communication with external services (ML service).
 */

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const getPredictions = async (departmentId: string, years: number[]) => {
  // Service logic to call ML service and get predictions
  // Will make HTTP request to ML service API
};

