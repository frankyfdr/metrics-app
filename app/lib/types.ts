export interface Metric {
  id: string;
  name: string;
  value: number;
  timestamp: string;
  createdAt: string;
}

export type TimeRange = '1h' | '24h' | '7d' | '30d' | 'all';

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  '1h': 'Last Hour',
  '24h': 'Last 24h',
  '7d': 'Last 7 Days',
  '30d': 'Last 30 Days',
  all: 'All Time',
};

export function getTimeRangeDate(range: TimeRange): Date | null {
  const now = new Date();
  switch (range) {
    case '1h':
      return new Date(now.getTime() - 60 * 60 * 1000);
    case '24h':
      return new Date(now.getTime() - 24 * 60 * 60 * 1000);
    case '7d':
      return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    case '30d':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    case 'all':
      return null;
  }
}
