/**
 * USE PREDICTIONS HOOK
 * 
 * Custom React hook for fetching AI predictions.
 * 
 * Why in features/predictions/hooks/: Feature-based hooks.
 */

import { useState, useEffect } from 'react';
import { Prediction } from '../types';

export const usePredictions = (departmentId: string, years: number[]) => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  return { predictions, loading, error };
};

