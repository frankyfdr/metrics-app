/**
 * Seed script to populate the database with sample metrics.
 * Usage: npx tsx prisma/seed.ts
 */
import 'dotenv/config';
import { PrismaClient } from '../app/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('Missing DIRECT_URL or DATABASE_URL environment variable');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const METRIC_NAMES = ['cpu_usage', 'memory_usage', 'request_count', 'response_time_ms', 'error_rate'];

function randomBetween(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

async function main() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.metric.deleteMany();

  const now = Date.now();
  const metrics: Array<{ name: string; value: number; timestamp: Date }> = [];

  // Generate 48 hours of data, one point per hour per metric
  for (let hoursAgo = 48; hoursAgo >= 0; hoursAgo--) {
    const timestamp = new Date(now - hoursAgo * 60 * 60 * 1000);

    for (const name of METRIC_NAMES) {
      let value: number;
      switch (name) {
        case 'cpu_usage':
          value = randomBetween(20, 85);
          break;
        case 'memory_usage':
          value = randomBetween(40, 90);
          break;
        case 'request_count':
          value = randomBetween(100, 5000);
          break;
        case 'response_time_ms':
          value = randomBetween(50, 500);
          break;
        case 'error_rate':
          value = randomBetween(0, 5);
          break;
        default:
          value = randomBetween(0, 100);
      }

      metrics.push({ name, value, timestamp });
    }
  }

  for (const metric of metrics) {
    await prisma.metric.create({ data: metric });
  }

  console.log(`Seeded ${metrics.length} metrics across ${METRIC_NAMES.length} metric types`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
