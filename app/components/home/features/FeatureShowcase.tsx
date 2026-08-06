import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';

export interface FeatureShowcaseProps {
  children: ReactNode;
  className?: string;
  layout?: 'left' | 'right' | 'full';
}

export function FeatureShowcase({
  children,
  className,
  layout = 'full',
}: FeatureShowcaseProps) {
  const layoutStyles = {
    left: 'flex flex-col lg:flex-row gap-8 lg:gap-12',
    right: 'flex flex-col lg:flex-row-reverse gap-8 lg:gap-12',
    full: 'flex flex-col items-center gap-6',
  };

  return (
    <div className={cn(layoutStyles[layout], className)}>
      {children}
    </div>
  );
}

export function FeatureShowcaseContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex-1 space-y-4', className)}>
      {children}
    </div>
  );
}

export function FeatureShowcaseMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex-1', className)}>
      {children}
    </div>
  );
}