'use client';

import { Metric } from '@/app/lib/types';
import { useMemo } from 'react';

interface MetricSummaryProps {
  metrics: Metric[];
}

interface StatCard {
  label: string;
  value: string;
  sublabel?: string;
}

export function MetricSummary({ metrics }: MetricSummaryProps) {
  const stats = useMemo((): StatCard[] => {
    if (metrics.length === 0) {
      return [
        { label: 'Total Points', value: '0' },
        { label: 'Average', value: '—' },
        { label: 'Min', value: '—' },
        { label: 'Max', value: '—' },
      ];
    }

    const values = metrics.map((m) => m.value);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const uniqueNames = new Set(metrics.map((m) => m.name)).size;

    return [
      {
        label: 'Total Points',
        value: metrics.length.toLocaleString(),
        sublabel: `${uniqueNames} metric${uniqueNames !== 1 ? 's' : ''}`,
      },
      {
        label: 'Average',
        value: formatValue(avg),
      },
      {
        label: 'Min',
        value: formatValue(min),
        sublabel: metrics.find((m) => m.value === min)?.name,
      },
      {
        label: 'Max',
        value: formatValue(max),
        sublabel: metrics.find((m) => m.value === max)?.name,
      },
    ];
  }, [metrics]);

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/50">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{stat.label}</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{stat.value}</p>
          {stat.sublabel && <p className="mt-0.5 truncate text-xs text-zinc-400 dark:text-zinc-500">{stat.sublabel}</p>}
        </div>
      ))}
    </div>
  );
}

function formatValue(val: number): string {
  if (Number.isInteger(val)) return val.toLocaleString();
  return val.toLocaleString(undefined, { maximumFractionDigits: 2 });
}
