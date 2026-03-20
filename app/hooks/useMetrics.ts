import { Metric, TimeRange, getTimeRangeDate } from '@/app/lib/types';
import { useCallback, useEffect, useState } from 'react';

interface UseMetricsOptions {
  refreshInterval?: number;
}

interface UseMetricsReturn {
  metrics: Metric[];
  metricNames: string[];
  selectedName: string | null;
  timeRange: TimeRange;
  loading: boolean;
  error: string | null;
  setSelectedName: (name: string | null) => void;
  setTimeRange: (range: TimeRange) => void;
  addMetric: (data: { name: string; value: number; timestamp?: string }) => Promise<void>;
  deleteMetric: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useMetrics({ refreshInterval = 30000 }: UseMetricsOptions = {}): UseMetricsReturn {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [metricNames, setMetricNames] = useState<string[]>([]);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async () => {
    try {
      const params = new URLSearchParams();

      if (selectedName) {
        params.set('name', selectedName);
      }

      const fromDate = getTimeRangeDate(timeRange);
      if (fromDate) {
        params.set('from', fromDate.toISOString());
      }

      const response = await fetch(`/api/metrics?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch metrics');

      const data: Metric[] = await response.json();
      setMetrics(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [selectedName, timeRange]);

  const fetchNames = useCallback(async () => {
    try {
      const response = await fetch('/api/metrics/names');
      if (!response.ok) return;
      const names: string[] = await response.json();
      setMetricNames(names);
    } catch {
      console.error('Failed to fetch metric names');
    }
  }, []);

  useEffect(() => {
    fetchMetrics();
    fetchNames();
  }, [fetchMetrics, fetchNames]);

  useEffect(() => {
    if (refreshInterval <= 0) return;
    const interval = setInterval(fetchMetrics, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchMetrics, refreshInterval]);

  const addMetric = async (data: { name: string; value: number; timestamp?: string }) => {
    const response = await fetch('/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create metric');
    }

    await fetchMetrics();
    await fetchNames();
  };

  const deleteMetric = async (id: string) => {
    const response = await fetch(`/api/metrics/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete metric');
    }

    await fetchMetrics();
    await fetchNames();
  };

  const refresh = async () => {
    setLoading(true);
    await fetchMetrics();
    await fetchNames();
  };

  return {
    metrics,
    metricNames,
    selectedName,
    timeRange,
    loading,
    error,
    setSelectedName,
    setTimeRange,
    addMetric,
    deleteMetric,
    refresh,
  };
}
