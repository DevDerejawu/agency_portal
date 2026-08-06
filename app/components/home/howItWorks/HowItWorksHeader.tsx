import { Badge } from '@/app/components/ui/Badge';

interface HowItWorksHeaderProps {
  badge?: string;
  title: string;
  description: string;
}

export function HowItWorksHeader({ badge, title, description }: HowItWorksHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      {badge && (
        <div className="flex justify-center mb-4">
          <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/30">
            {badge}
          </Badge>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
        {title}
      </h2>
      <p className="mt-3 text-base sm:text-lg text-muted-foreground">
        {description}
      </p>
    </div>
  );
}