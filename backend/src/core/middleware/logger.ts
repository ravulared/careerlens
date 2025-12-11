/**
 * LOGGER MIDDLEWARE
 * 
 * Request logging middleware.
 * 
 * Why in core/middleware/: Core framework-level middleware.
 */

import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
};

