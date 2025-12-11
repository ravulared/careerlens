/**
 * STATISTICS ROUTES
 * 
 * Express routes for statistics endpoints.
 * 
 * Why in modules/statistics/: Domain-driven design.
 */

import { Router } from 'express';
import * as statisticsController from './statistics.controller';

const router = Router();

router.get('/', statisticsController.getStatistics);
router.get('/department/:id', statisticsController.getStatisticsByDepartment);

export default router;

