/**
 * HELPER FUNCTIONS
 * 
 * Utility functions used throughout the backend.
 * Common functions for formatting, calculations, etc.
 * 
 * Why in utils/: Reusable utility functions.
 * Centralizes common functions used across the backend.
 */

export const calculatePlacementRate = (placed: number, total: number): number => {
  // Calculate placement rate percentage
  return total > 0 ? placed / total : 0;
};

export const formatResponse = (data: any, message?: string) => {
  // Format API response consistently
  return { data, message };
};

