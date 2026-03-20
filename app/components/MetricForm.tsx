'use client';

import { useState } from 'react';
import { MetricFormField } from '@/app/components/MetricFormField';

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
        <MetricFormField
          id="metric-name"
          label="Metric Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. cpu_usage"
          required
          maxLength={100}
        />

        <MetricFormField
          id="metric-value"
          label="Value"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. 42.5"
          required
          step="any"
        />

        <MetricFormField
          id="metric-timestamp"
          label="Timestamp"
          optionalLabel="optional"
          type="datetime-local"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
        />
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
