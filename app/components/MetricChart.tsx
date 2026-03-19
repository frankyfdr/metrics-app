'use client';

import { Metric } from '@/app/lib/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';

interface MetricChartProps {
  metrics: Metric[];
  selectedName: string | null;
}

const COLORS = [
  '#3b82f6', // blue
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ef4444', // red
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#84cc16', // lime
  '#6366f1', // indigo
];

function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 24) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  if (diffHours < 24 * 7) {
    return date.toLocaleDateString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  }
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

interface ChartDataPoint {
  timestamp: string;
  displayTime: string;
  [key: string]: string | number | undefined;
}

export function MetricChart({ metrics, selectedName }: MetricChartProps) {
  const { chartData, metricNames } = useMemo(() => {
    if (metrics.length === 0) return { chartData: [], metricNames: [] };

    const names = selectedName ? [selectedName] : [...new Set(metrics.map((m) => m.name))].sort();

    // Group metrics by timestamp and create data points
    const timeMap = new Map<string, ChartDataPoint>();

    for (const metric of metrics) {
      const key = metric.timestamp;
      if (!timeMap.has(key)) {
        timeMap.set(key, {
          timestamp: metric.timestamp,
          displayTime: formatTimestamp(metric.timestamp),
        });
      }
      const point = timeMap.get(key)!;
      point[metric.name] = metric.value;
    }

    const data = Array.from(timeMap.values()).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    return { chartData: data, metricNames: names };
  }, [metrics, selectedName]);

  if (metrics.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 dark:border-zinc-700">
        <div className="text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">No metrics to display</p>
          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">Add some metrics using the form above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
          <XAxis dataKey="displayTime" tick={{ fontSize: 12, fill: '#71717a' }} tickLine={{ stroke: '#d4d4d8' }} />
          <YAxis tick={{ fontSize: 12, fill: '#71717a' }} tickLine={{ stroke: '#d4d4d8' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e4e4e7',
              borderRadius: '8px',
              fontSize: '13px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
            labelFormatter={(_, payload) => {
              if (payload?.[0]?.payload?.timestamp) {
                return new Date(payload[0].payload.timestamp).toLocaleString();
              }
              return '';
            }}
          />
          {metricNames.length > 1 && <Legend />}
          {metricNames.map((name, i) => (
            <Line
              key={name}
              type="monotone"
              dataKey={name}
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={2}
              dot={{ r: 3, strokeWidth: 2 }}
              activeDot={{ r: 5, strokeWidth: 2 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
