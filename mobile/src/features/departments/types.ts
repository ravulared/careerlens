/**
 * DEPARTMENT FEATURE TYPES
 * 
 * TypeScript type definitions specific to the departments feature.
 * All department-related types are centralized here for this feature.
 * 
 * Why in features/departments/: Feature-based architecture keeps all
 * department-related code (types, hooks, api, utils) together.
 */

export interface Department {
  id: string;
  name: string;
  category: 'engineering' | 'mbbs' | 'commerce' | 'arts' | 'mba' | 'govt-jobs';
  description?: string;
}

export interface DepartmentWithStats extends Department {
  totalGraduated: number;
  placed: number;
  unplaced: number;
  placementRate: number;
}

