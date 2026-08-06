import { ReactNode } from 'react';
import { Card, CardContent } from '@/app/components/ui/Card';
import { cn } from '@/app/lib/utils';

interface HowItWorksStepProps {
  number: number;
  title: string;
  description: string;
  icon: ReactNode;
  color?: 'default' | 'primary' | 'success' | 'warning';
  isLast?: boolean;
}

const colorStyles = {
  default: 'bg-muted/30 border-border',
  primary: 'bg-primary/5 border-primary/20',
  success: 'bg-green-500/5 border-green-500/20',
  warning: 'bg-yellow-500/5 border-yellow-500/20',
};

const iconColorStyles = {
  default: 'bg-muted text-foreground',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-green-500/10 text-green-600',
  warning: 'bg-yellow-500/10 text-yellow-600',
};

export function HowItWorksStep({
  number,
  title,
  description,
  icon,
  color = 'default',
  isLast = false,
}: HowItWorksStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Step Number Circle */}
      <div className="relative z-10">
        <div className={cn(
          'flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-300',
          'group-hover:scale-105 group-hover:shadow-lg',
          colorStyles[color],
          iconColorStyles[color]
        )}>
          <span className="text-2xl font-bold">{number}</span>
        </div>
      </div>

      {/* Content Card */}
      <Card className={cn(
        'mt-4 w-full border transition-all duration-300 group-hover:shadow-md',
        colorStyles[color]
      )}>
        <CardContent className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className={cn(
              'rounded-lg p-1.5',
              iconColorStyles[color]
            )}>
              {icon}
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}