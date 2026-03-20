import { InputHTMLAttributes } from 'react';

interface MetricFormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  optionalLabel?: string;
}

export function MetricFormField({ label, optionalLabel, className, id, ...inputProps }: MetricFormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
        {optionalLabel ? <span className="ml-1 font-normal text-zinc-400">({optionalLabel})</span> : null}
      </label>
      <input
        id={id}
        className={[
          'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...inputProps}
      />
    </div>
  );
}
