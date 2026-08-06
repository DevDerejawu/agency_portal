import { ReactNode } from 'react';
import { Badge } from '@/app/components/ui/Badge';
import { cn } from '@/app/lib/utils';

export interface FeatureHeaderProps {
  badge?: string;
  title: string;
  description: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function FeatureHeader({
  badge,
  title,
  description,
  align = 'center',
  className,
}: FeatureHeaderProps) {
  const alignStyles = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const alignContainerStyles = {
    left: 'items-start',
    center: 'items-center',
    right: 'items-end',
  };

  return (
    <div className={cn('space-y-4', alignStyles[align], className)}>
      {badge && (
        <div className={cn('flex', {
          'justify-start': align === 'left',
          'justify-center': align === 'center',
          'justify-end': align === 'right',
        })}>
          <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/30">
            {badge}
          </Badge>
        </div>
      )}
      
      <h2 className={cn(
        'text-3xl sm:text-4xl font-bold tracking-tight',
        align === 'center' && 'mx-auto max-w-2xl'
      )}>
        {title}
      </h2>
      
      <p className={cn(
        'text-base sm:text-lg text-muted-foreground',
        align === 'center' && 'mx-auto max-w-2xl'
      )}>
        {description}
      </p>
    </div>
  );
}