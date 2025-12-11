/**
 * DEPARTMENT FORMATTERS
 * 
 * Utility functions for formatting department-related data.
 * Feature-specific formatting logic.
 * 
 * Why in features/departments/utils/: Keeps formatting logic
 * close to where it's used within the feature.
 */

export const formatDepartmentName = (name: string): string => {
  // Format department name for display
  return name;
};

export const formatPlacementRate = (rate: number): string => {
  // Format placement rate as percentage
  return `${(rate * 100).toFixed(1)}%`;
};

