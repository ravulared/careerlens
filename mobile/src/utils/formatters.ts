/**
 * DATA FORMATTING UTILITIES
 * 
 * Helper functions for formatting data (numbers, dates, percentages).
 * Keeps formatting logic consistent across the app.
 * 
 * Why in utils/: Utility functions used throughout the app.
 * Separating utilities makes them easy to find and test.
 */

export const formatNumber = (num: number): string => {
  // Format large numbers (e.g., 10000 -> "10,000")
  return num.toLocaleString();
};

export const formatPercentage = (num: number): string => {
  // Format as percentage (e.g., 0.85 -> "85%")
  return `${(num * 100).toFixed(1)}%`;
};

export const formatYear = (year: number): string => {
  // Format year display
  return year.toString();
};

