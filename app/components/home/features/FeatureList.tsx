import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';

export interface FeatureItem {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface FeatureListProps {
  items: FeatureItem[];
  variant?: 'vertical' | 'horizontal';
  className?: string;
}

export function FeatureList({
  items,
  variant = 'vertical',
  className,
}: FeatureListProps) {
  const containerStyles = {
    vertical: 'space-y-4',
    horizontal: 'grid grid-cols-1 md:grid-cols-3 gap-6',
  };

  return (
    <div className={cn(containerStyles[variant], className)}>
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            'flex gap-4 rounded-lg p-4 transition-colors hover:bg-muted/50',
            variant === 'horizontal' && 'flex-col items-center text-center'
          )}
        >
          <div className={cn(
            'shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary',
            variant === 'horizontal' && 'p-3.5'
          )}>
            {item.icon}
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{item.title}</h4>
            <p className="text-sm text-muted-foreground mt-1">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}