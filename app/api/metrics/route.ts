import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { createMetricSchema, metricsQuerySchema } from '@/app/lib/validations';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const parsed = metricsQuerySchema.safeParse({
    name: searchParams.get('name') ?? undefined,
    from: searchParams.get('from') ?? undefined,
    to: searchParams.get('to') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid query parameters', details: parsed.error.issues }, { status: 400 });
  }

  const { name, from, to, limit } = parsed.data;

  const where: Record<string, unknown> = {};

  if (name) {
    where.name = name;
  }

  if (from || to) {
    where.timestamp = {
      ...(from && { gte: new Date(from) }),
      ...(to && { lte: new Date(to) }),
    };
  }

  const metrics = await prisma.metric.findMany({
    where,
    orderBy: { timestamp: 'asc' },
    take: limit ?? 1000,
  });

  return NextResponse.json(metrics);
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = createMetricSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
  }

  const { name, value, timestamp } = parsed.data;

  const metric = await prisma.metric.create({
    data: {
      name: name.trim(),
      value,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
    },
  });

  return NextResponse.json(metric, { status: 201 });
}
