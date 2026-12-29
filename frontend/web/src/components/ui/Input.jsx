import { clsx } from 'clsx';
import { forwardRef, useId } from 'react';

const Input = forwardRef(function Input({ label, error, className, id, ...props }, ref) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-text-body)]">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={clsx(
          'h-11 px-3.5 rounded-md text-[15px] bg-bg-elevated border transition-all outline-none',
          'text-[var(--color-text-heading)] placeholder:text-[var(--color-text-hint)]',
          error
            ? 'border-danger focus:ring-2 focus:ring-danger/20'
            : 'border-[var(--color-border)] focus:border-[var(--color-border-focus)] focus:ring-2 focus:ring-primary/15',
          className
        )}
        {...props}
      />
      {error && <p id={errorId} className="text-xs text-danger">{error}</p>}
    </div>
  );
});

export default Input;
