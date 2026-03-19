'use client';

import { Metric } from '@/app/lib/types';
import { useState } from 'react';

interface MetricTableProps {
  metrics: Metric[];
  onDelete: (id: string) => Promise<void>;
}

export function MetricTable({ metrics, onDelete }: MetricTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  if (metrics.length === 0) {
    return null;
  }

  // Show the most recent metrics first
  const sorted = [...metrics].reverse();

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
      <div className="max-h-64 overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-zinc-50 dark:bg-zinc-800">
            <tr>
              <th className="px-4 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Name</th>
              <th className="px-4 py-2.5 text-right text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Value</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Timestamp</th>
              <th className="px-4 py-2.5 text-right text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-700/50">
            {sorted.map((metric) => (
              <tr key={metric.id} className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                <td className="px-4 py-2.5 font-medium text-zinc-900 dark:text-zinc-100">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    {metric.name}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums text-zinc-700 dark:text-zinc-300">
                  {typeof metric.value === 'number' ? metric.value.toLocaleString(undefined, { maximumFractionDigits: 4 }) : metric.value}
                </td>
                <td className="px-4 py-2.5 text-zinc-500 dark:text-zinc-400">{new Date(metric.timestamp).toLocaleString()}</td>
                <td className="px-4 py-2.5 text-right">
                  <button
                    onClick={() => handleDelete(metric.id)}
                    disabled={deletingId === metric.id}
                    className="text-xs text-zinc-400 transition-colors hover:text-red-600 disabled:opacity-50 dark:text-zinc-500 dark:hover:text-red-400"
                    title="Delete metric"
                  >
                    {deletingId === metric.id ? '...' : '✕'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
