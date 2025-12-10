/**
 * STATISTICS TYPES
 * 
 * TypeScript type definitions for statistics data.
 * Defines the structure of graduation and placement statistics.
 * 
 * Why in types/: Type definitions for statistics data.
 * Keeps type definitions organized by domain.
 */

export interface Statistics {
  id: string;
  departmentId: string;
  year: number;
  totalGraduated: number;
  placed: number;
  unplaced: number;
  placementRate: number;
}

export interface StatisticsByYear {
  year: number;
  statistics: Statistics[];
}

