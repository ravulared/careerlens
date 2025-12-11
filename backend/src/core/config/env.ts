/**
 * ENVIRONMENT CONFIGURATION
 * 
 * Environment variables and configuration.
 * 
 * Why in core/config/: Core configuration shared across modules.
 */

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mlServiceUrl: process.env.ML_SERVICE_URL || 'http://localhost:8000',
  databaseUrl: process.env.DATABASE_URL || '',
};

