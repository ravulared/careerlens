/**
 * USER FEATURE TYPES
 * 
 * TypeScript type definitions for user feature (if needed for future).
 * 
 * Why in features/user/: Feature-based architecture for future user features.
 */

export interface User {
  id: string;
  name?: string;
  preferences?: {
    favoriteDepartments?: string[];
  };
}

