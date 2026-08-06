import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
}

export const Divider = React.forwardRef<HTMLHRElement, DividerProps>(
  ({ className, orientation = 'horizontal', variant = 'solid', ...props }, ref) => {
    const variantStyles = {
      solid: 'border-border',
      dashed: 'border-border border-dashed',
      dotted: 'border-border border-dotted',
    };

    return (
      <hr
        ref={ref}
        className={cn(
          'border-0',
          orientation === 'horizontal'
            ? 'w-full border-t'
            : 'h-full border-l min-h-[20px]',
          variantStyles[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Divider.displayName = 'Divider';