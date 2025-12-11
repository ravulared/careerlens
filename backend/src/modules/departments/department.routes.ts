/**
 * DEPARTMENT ROUTES
 * 
 * Express routes for department endpoints.
 * 
 * Why in modules/departments/: Domain-driven design - routes
 * are part of the department module.
 */

import { Router } from 'express';
import * as departmentController from './department.controller';

const router = Router();

router.get('/', departmentController.getAllDepartments);
router.get('/:id', departmentController.getDepartmentById);

export default router;

