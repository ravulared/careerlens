/**
 * INPUT VALIDATION UTILITIES
 * 
 * Functions to validate user inputs (years, department IDs, etc.).
 * Ensures data integrity before sending to API.
 * 
 * Why in utils/: Validation logic is reusable across components.
 * Centralizing validation makes it easy to maintain and test.
 */

export const isValidYear = (year: number): boolean => {
  // Validate year is within acceptable range
  const currentYear = new Date().getFullYear();
  return year >= currentYear - 10 && year <= currentYear + 10;
};

export const isValidDepartmentId = (id: string): boolean => {
  // Validate department ID format
  return id.length > 0;
};

