'use client';

import { useState } from 'react';

interface MetricFormProps {
  onSubmit: (data: { name: string; value: number; timestamp?: string }) => Promise<void>;
}

export function MetricForm({ onSubmit }: MetricFormProps) {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [timestamp, setTimestamp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const parsedValue = parseFloat(value);
    if (isNaN(parsedValue)) {
      setError('Value must be a valid number');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        value: parsedValue,
        ...(timestamp && { timestamp: new Date(timestamp).toISOString() }),
      });
      setName('');
      setValue('');
      setTimestamp('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create metric');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="metric-name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            Metric Name
          </label>
          <input
            id="metric-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. cpu_usage"
            required
            maxLength={100}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>

        <div>
          <label htmlFor="metric-value" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            Value
          </label>
          <input
            id="metric-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 42.5"
            required
            step="any"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>

        <div>
          <label htmlFor="metric-timestamp" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            Timestamp <span className="text-zinc-400 font-normal">(optional)</span>
          </label>
          <input
            id="metric-timestamp"
            type="datetime-local"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting || !name.trim() || !value}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            <>
              <LoadingSpinner />
              Adding...
            </>
          ) : (
            'Add Metric'
          )}
        </button>

        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

        {success && <p className="text-sm text-green-600 dark:text-green-400">✓ Metric added successfully</p>}
      </div>
    </form>
  );
}

function LoadingSpinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
