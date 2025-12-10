/**
 * API RESPONSE TYPES
 * 
 * TypeScript types for API responses.
 * Defines the structure of data returned from backend API.
 * 
 * Why in types/: Centralized API response types.
 * Ensures frontend and backend data structures match.
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

