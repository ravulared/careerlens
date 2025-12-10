/**
 * DEPARTMENT TYPES
 * 
 * TypeScript type definitions for department-related data.
 * Ensures type safety when working with department data throughout the app.
 * 
 * Why in types/: Centralized type definitions make code more maintainable.
 * Separating types by domain (department, statistics, etc.) keeps types organized.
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

