/**
 * PREDICTION MODEL
 * 
 * TypeScript type definitions for Prediction data.
 * Defines the structure of AI prediction results.
 * 
 * Why in models/: Type definitions for prediction data.
 * Keeps model types organized and type-safe.
 */

export interface Prediction {
  id: string;
  departmentId: string;
  year: number;
  predictedPlaced: number;
  predictedUnplaced: number;
  confidence: number;
  createdAt: Date;
}

