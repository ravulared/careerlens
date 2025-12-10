/**
 * STATISTICS MODEL
 * 
 * TypeScript type definitions for Statistics database model.
 * Defines the structure of statistics data in the database.
 * 
 * Why in models/: Type definitions for statistics database model.
 * Keeps model types organized by domain.
 */

export interface Statistics {
  id: string;
  departmentId: string;
  year: number;
  totalGraduated: number;
  placed: number;
  unplaced: number;
  placementRate: number;
  createdAt: Date;
  updatedAt: Date;
}

