/**
 * LOGGER MIDDLEWARE
 * 
 * Logging middleware for Express.
 * Logs all incoming requests for debugging and monitoring.
 * 
 * Why in middleware/: Express middleware for logging.
 * Centralizes logging logic so all requests are logged consistently.
 */

import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
  // Logging logic will be implemented here
  console.log(`${req.method} ${req.path}`);
  next();
};

