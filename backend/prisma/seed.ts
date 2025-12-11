/**
 * DATABASE SEED FILE
 * 
 * Seeds the database with initial data.
 * Run with: npx prisma db seed
 * 
 * Why in prisma/: Prisma convention for seed files.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed initial data here
  console.log('Seeding database...');
  
  // Example: Create initial departments
  // await prisma.department.createMany({
  //   data: [
  //     { name: 'Computer Science', category: 'engineering' },
  //     { name: 'Electronics', category: 'engineering' },
  //   ],
  // });
  
  console.log('Seeding completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

