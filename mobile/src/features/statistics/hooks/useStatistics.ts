/**
 * USE STATISTICS HOOK
 * 
 * Custom React hook for fetching statistics data.
 * 
 * Why in features/statistics/hooks/: Feature-based hooks.
 */

import { useState, useEffect } from 'react';
import { Statistics } from '../types';

export const useStatistics = (departmentId?: string, year?: number) => {
  const [statistics, setStatistics] = useState<Statistics[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  return { statistics, loading, error };
};

