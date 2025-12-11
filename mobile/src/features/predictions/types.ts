/**
 * PREDICTIONS FEATURE TYPES
 * 
 * TypeScript type definitions for predictions feature.
 * 
 * Why in features/predictions/: Feature-based architecture.
 */

export interface Prediction {
  id: string;
  departmentId: string;
  year: number;
  predictedPlaced: number;
  predictedUnplaced: number;
  confidence: number;
}

