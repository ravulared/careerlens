/**
 * STATISTICS SERVICE
 * 
 * Business logic for statistics operations.
 * 
 * Why in modules/statistics/: Domain-driven design.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const statisticsService = {
  async findByFilters(filters: { departmentId?: string; year?: number }) {
    return await prisma.statistics.findMany({
      where: {
        ...(filters.departmentId && { departmentId: filters.departmentId }),
        ...(filters.year && { year: filters.year }),
      },
    });
  },

  async findByDepartmentId(departmentId: string) {
    return await prisma.statistics.findMany({
      where: { departmentId },
      orderBy: { year: 'asc' },
    });
  },
};

