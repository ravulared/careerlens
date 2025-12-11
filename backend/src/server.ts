/**
 * EXPRESS SERVER ENTRY POINT
 * 
 * Main server file that sets up Express app, middleware, and routes.
 * This is where the backend server starts.
 * 
 * Why here: Entry point for the backend application.
 * Sets up the Express server and connects all routes and middleware.
 */

import express from 'express';
import cors from 'cors';
import { errorHandler } from './core/middleware/errorHandler';
import { logger } from './core/middleware/logger';
import { config } from './core/config/env';

// Import module routes
import departmentRoutes from './modules/departments/department.routes';
import statisticsRoutes from './modules/statistics/statistics.routes';
import predictionRoutes from './modules/predictions/prediction.routes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Module routes
app.use('/api/departments', departmentRoutes);
app.use('/api/statistics', statisticsRoutes);
app.use('/api/predictions', predictionRoutes);

// Error handling
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});

