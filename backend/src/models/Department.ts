/**
 * DEPARTMENT MODEL
 * 
 * TypeScript type definitions for Department database model.
 * Defines the structure of department data in the database.
 * 
 * Why in models/: Type definitions for database models.
 * Keeps model types organized and separate from Prisma schema.
 */

export interface Department {
  id: string;
  name: string;
  category: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

