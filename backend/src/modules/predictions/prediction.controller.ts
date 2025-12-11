/**
 * PREDICTION CONTROLLER
 * 
 * Handles HTTP requests for prediction endpoints.
 * 
 * Why in modules/predictions/: Domain-driven design.
 */

import { Request, Response } from 'express';
import { predictionService } from './prediction.service';

export const getPredictions = async (req: Request, res: Response) => {
  try {
    const { departmentId, years } = req.query;
    const predictions = await predictionService.getPredictions(
      departmentId as string,
      JSON.parse(years as string)
    );
    res.json({ data: predictions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch predictions' });
  }
};

