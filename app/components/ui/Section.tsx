import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Vertical spacing variant
   * @default 'lg'
   */
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /**
   * Background style variant
   * @default 'default'
   */
  background?: 'default' | 'muted' | 'card' | 'primary' | 'transparent';
  /**
   * Whether the section should be full-width
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Whether to add a container inside
   * @default true
   */
  containerized?: boolean;
  /**
   * Max width for the container
   */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  /**
   * Adds a subtle border top
   * @default false
   */
  borderTop?: boolean;
  /**
   * Adds a subtle border bottom
   * @default false
   */
  borderBottom?: boolean;
  /**
   * Custom ID for anchor links
   */
  id?: string;
  /**
   * Optional decorative element (e.g., gradient, pattern)
   */
  decorative?: React.ReactNode;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      children,
      spacing = 'lg',
      background = 'default',
      fullWidth = false,
      containerized = true,
      maxWidth = 'xl',
      borderTop = false,
      borderBottom = false,
      id,
      decorative,
      ...props
    },
    ref
  ) => {
    const spacingStyles = {
      none: 'py-0',
      sm: 'py-8 md:py-12',
      md: 'py-12 md:py-16',
      lg: 'py-16 md:py-20 lg:py-24',
      xl: 'py-20 md:py-28 lg:py-32',
      '2xl': 'py-24 md:py-36 lg:py-48',
    };

    const backgroundStyles = {
      default: 'bg-background',
      muted: 'bg-muted/30',
      card: 'bg-card',
      primary: 'bg-primary text-primary-foreground',
      transparent: 'bg-transparent',
    };

    const borderStyles = cn(
      borderTop && 'border-t border-border',
      borderBottom && 'border-b border-border'
    );

    const ContentWrapper = containerized
      ? ({ children }: { children: React.ReactNode }) => (
          <div className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', {
            'max-w-screen-sm': maxWidth === 'sm',
            'max-w-screen-md': maxWidth === 'md',
            'max-w-screen-lg': maxWidth === 'lg',
            'max-w-screen-xl': maxWidth === 'xl',
            'max-w-screen-2xl': maxWidth === '2xl',
            'max-w-full': maxWidth === 'full',
          })}>
            {children}
          </div>
        )
      : ({ children }: { children: React.ReactNode }) => <>{children}</>;

    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          'relative w-full',
          spacingStyles[spacing],
          backgroundStyles[background],
          borderStyles,
          !fullWidth && 'overflow-hidden',
          className
        )}
        {...props}
      >
        {decorative && (
          <div className="absolute inset-0 -z-10 pointer-events-none">
            {decorative}
          </div>
        )}
        <ContentWrapper>{children}</ContentWrapper>
      </section>
    );
  }
);

Section.displayName = 'Section';