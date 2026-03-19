'use client';

import { TimeRange, TIME_RANGE_LABELS } from '@/app/lib/types';

interface MetricFiltersProps {
  metricNames: string[];
  selectedName: string | null;
  timeRange: TimeRange;
  onNameChange: (name: string | null) => void;
  onTimeRangeChange: (range: TimeRange) => void;
}

export function MetricFilters({ metricNames, selectedName, timeRange, onNameChange, onTimeRangeChange }: MetricFiltersProps) {
  const timeRanges: TimeRange[] = ['1h', '24h', '7d', '30d', 'all'];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <label htmlFor="metric-filter" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Metric:
        </label>
        <select
          id="metric-filter"
          value={selectedName ?? ''}
          onChange={(e) => onNameChange(e.target.value || null)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        >
          <option value="">All Metrics</option>
          {metricNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
        {timeRanges.map((range) => (
          <button
            key={range}
            onClick={() => onTimeRangeChange(range)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              timeRange === range
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            {TIME_RANGE_LABELS[range]}
          </button>
        ))}
      </div>
    </div>
  );
}
