/**
 * APPLICATION ERROR CLASS
 * 
 * Custom error class for application-specific errors.
 * 
 * Why in core/errors/: Core error handling infrastructure.
 */

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

