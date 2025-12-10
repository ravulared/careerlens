/**
 * ERROR HANDLER MIDDLEWARE
 * 
 * Global error handling middleware for Express.
 * Catches errors and sends consistent error responses.
 * 
 * Why in middleware/: Express middleware for error handling.
 * Centralizes error handling logic so all errors are handled consistently.
 */

import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Error handling logic will be implemented here
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};

