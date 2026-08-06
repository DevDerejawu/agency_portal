import { ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/Card';
import { cn } from '@/app/lib/utils';

export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  variant?: 'default' | 'primary' | 'muted';
}

export function FeatureCard({
  icon,
  title,
  description,
  className,
  variant = 'default',
}: FeatureCardProps) {
  const variantStyles = {
    default: 'border-border hover:border-primary/30',
    primary: 'border-primary/20 bg-primary/5 hover:border-primary/40',
    muted: 'border-border bg-muted/30 hover:border-primary/30',
  };

  return (
    <Card
      hover
      className={cn(
        'group relative transition-all duration-300',
        variantStyles[variant],
        className
      )}
    >
      <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-primary/10 group-hover:to-primary/5 transition-all duration-500" />
      
      <CardHeader className="flex flex-row items-center gap-4 space-y-0">
        <div className="shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary/20">
          {icon}
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}