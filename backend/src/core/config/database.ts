/**
 * DATABASE CONFIGURATION
 * 
 * Prisma client configuration and database setup.
 * 
 * Why in core/config/: Core configuration that's used across modules.
 */

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

