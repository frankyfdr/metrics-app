import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET() {
  const metrics = await prisma.metric.findMany({
    select: { name: true },
    distinct: ['name'],
    orderBy: { name: 'asc' },
  });

  const names = metrics.map((m) => m.name);
  return NextResponse.json(names);
}
