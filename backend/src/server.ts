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
import { errorHandler } from './middleware/errorHandler';
import { logger } from './middleware/logger';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes will be added here
// app.use('/api/departments', departmentRoutes);
// app.use('/api/statistics', statisticsRoutes);
// app.use('/api/predictions', predictionRoutes);

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

