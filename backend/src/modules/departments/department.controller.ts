/**
 * DEPARTMENT CONTROLLER
 * 
 * Handles HTTP requests for department-related endpoints.
 * Part of the departments domain module.
 * 
 * Why in modules/departments/: Domain-driven design - all department
 * related code (controller, service, routes, types) are in one module.
 */

import { Request, Response } from 'express';
import { departmentService } from './department.service';

export const getAllDepartments = async (req: Request, res: Response) => {
  try {
    const departments = await departmentService.findAll();
    res.json({ data: departments });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};

export const getDepartmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const department = await departmentService.findById(id);
    if (!department) {
      return res.status(404).json({ error: 'Department not found' });
    }
    res.json({ data: department });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch department' });
  }
};

