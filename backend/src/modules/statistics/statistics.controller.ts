/**
 * STATISTICS CONTROLLER
 * 
 * Handles HTTP requests for statistics endpoints.
 * 
 * Why in modules/statistics/: Domain-driven design.
 */

import { Request, Response } from 'express';
import { statisticsService } from './statistics.service';

export const getStatistics = async (req: Request, res: Response) => {
  try {
    const { departmentId, year } = req.query;
    const statistics = await statisticsService.findByFilters({
      departmentId: departmentId as string,
      year: year ? parseInt(year as string) : undefined,
    });
    res.json({ data: statistics });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

export const getStatisticsByDepartment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const statistics = await statisticsService.findByDepartmentId(id);
    res.json({ data: statistics });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

