/**
 * DEPARTMENT SERVICE
 * 
 * Business logic for department operations.
 * Handles database queries and business rules.
 * 
 * Why in modules/departments/: Domain-driven design - service
 * logic is part of the department domain module.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const departmentService = {
  async findAll() {
    // Fetch all departments from database
    return await prisma.department.findMany();
  },

  async findById(id: string) {
    // Fetch specific department
    return await prisma.department.findUnique({
      where: { id },
      include: {
        statistics: true,
      },
    });
  },
};

