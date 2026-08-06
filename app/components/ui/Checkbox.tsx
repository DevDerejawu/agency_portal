import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string; // Changed to string only
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            ref={ref}
            id={checkboxId}
            className={cn(
              'mt-0.5 h-4 w-4 shrink-0 rounded border border-input bg-background text-primary',
              'focus:outline-none focus:ring-2 focus:ring-primary/50',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'accent-primary',
              error && 'border-destructive',
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={checkboxId}
              className="text-sm text-foreground cursor-pointer select-none"
            >
              {label}
            </label>
          )}
        </div>
        {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';