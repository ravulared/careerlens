/**
 * PREDICTION ROUTES
 * 
 * Express routes for prediction endpoints.
 * 
 * Why in modules/predictions/: Domain-driven design.
 */

import { Router } from 'express';
import * as predictionController from './prediction.controller';

const router = Router();

router.get('/', predictionController.getPredictions);

export default router;

