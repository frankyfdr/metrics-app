'use client';

import { useMetrics } from '@/app/hooks/useMetrics';
import { MetricForm } from '@/app/components/MetricForm';
import { MetricChart } from '@/app/components/MetricChart';
import { MetricFilters } from '@/app/components/MetricFilters';
import { MetricSummary } from '@/app/components/MetricSummary';
import { MetricTable } from '@/app/components/MetricTable';

export default function Home() {
  const { metrics, metricNames, selectedName, timeRange, loading, error, setSelectedName, setTimeRange, addMetric, deleteMetric, refresh } =
    useMetrics();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-bold">M</div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">MetricFlow</h1>
          </div>
          <button
            onClick={refresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-sm transition-colors hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            <svg className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {/* Add Metric Section */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-base font-semibold text-zinc-900 dark:text-zinc-100">Add New Metric</h2>
          <MetricForm onSubmit={addMetric} />
        </section>

        {/* Error Display */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Summary Stats */}
        <MetricSummary metrics={metrics} />

        {/* Chart Section */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Metrics Over Time</h2>
          </div>
          <MetricFilters
            metricNames={metricNames}
            selectedName={selectedName}
            timeRange={timeRange}
            onNameChange={setSelectedName}
            onTimeRangeChange={setTimeRange}
          />
          <div className="mt-4">
            {loading ? (
              <div className="flex h-64 items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-blue-600" />
              </div>
            ) : (
              <MetricChart metrics={metrics} selectedName={selectedName} />
            )}
          </div>
        </section>

        {/* Recent Metrics Table */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-base font-semibold text-zinc-900 dark:text-zinc-100">Recent Metrics</h2>
          <MetricTable metrics={metrics} onDelete={deleteMetric} />
          {metrics.length === 0 && !loading && (
            <p className="text-sm text-zinc-400 dark:text-zinc-500">No metrics recorded yet. Use the form above to add your first metric.</p>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-6 dark:border-zinc-800">
        <p className="text-center text-xs text-zinc-400 dark:text-zinc-500">MetricFlow — Built with Next.js, Prisma & Recharts by Frank R.</p>
      </footer>
    </div>
  );
}
