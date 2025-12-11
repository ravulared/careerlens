/**
 * PREDICTION SERVICE
 * 
 * Business logic for AI predictions.
 * Calls ML service to get predictions.
 * 
 * Why in modules/predictions/: Domain-driven design.
 */

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const predictionService = {
  async getPredictions(departmentId: string, years: number[]) {
    // Call ML service API
    const response = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ departmentId, years }),
    });
    return await response.json();
  },
};

