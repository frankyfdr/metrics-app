import { z } from 'zod/v4';

export const createMetricSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be 100 characters or less')
    .regex(/^[a-zA-Z0-9_.\-\s]+$/, 'Name can only contain letters, numbers, spaces, dots, hyphens and underscores'),
  value: z.number().finite('Value must be a finite number'),
  timestamp: z.iso.datetime().optional(),
});

export type CreateMetricInput = z.infer<typeof createMetricSchema>;

export const metricsQuerySchema = z.object({
  name: z.string().optional(),
  from: z.iso.datetime().optional(),
  to: z.iso.datetime().optional(),
  limit: z.coerce.number().int().min(1).max(10000).optional(),
});
