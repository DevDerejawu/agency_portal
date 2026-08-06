import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  asChild?: boolean;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md', 
    asChild = false, 
    fullWidth = false,
    children,
    ...props 
  }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center cursor-pointer font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantStyles = {
      primary:
        'bg-primary text-primary-foreground hover:bg-primary-dark focus:ring-primary/50',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-secondary/50',
      outline:
        'border-2 border-border bg-transparent hover:bg-muted focus:ring-border',
      ghost: 'bg-transparent hover:bg-muted focus:ring-muted',
      destructive:
        'bg-destructive text-white hover:bg-destructive/90 focus:ring-destructive/50',
      link: 'text-primary underline-offset-4 hover:underline bg-transparent p-0 h-auto focus:ring-primary/50',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-7 py-3.5 text-lg',
      icon: 'p-2 w-10 h-10',
    };

    const Comp = asChild ? 'span' : 'button';

    return (
      <Comp
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        ref={ref as any}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';