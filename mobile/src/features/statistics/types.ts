/**
 * STATISTICS FEATURE TYPES
 * 
 * TypeScript type definitions specific to the statistics feature.
 * 
 * Why in features/statistics/: Feature-based architecture.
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

