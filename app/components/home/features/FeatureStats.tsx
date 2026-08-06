import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';
 import { Globe, ShieldCheck, Rocket, Star } from "lucide-react";

export interface StatItem {
  value: string;
  label: string;
  icon?: ReactNode;
}



export function FeatureStats() {
  const sitesLaunched = 20;
    
   

const displayStats = [
  {
    icon: Globe,
    value: `${sitesLaunched}+`,
    label: "Sites Launched",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Uptime Guarantee",
  },
  {
    icon: Rocket,
    value: "24hrs",
    label: "Deployment Time",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Founder Rating",
  },
];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {displayStats.map((stat, index) => (
        
        <div
          key={index}
          className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-6 text-center gap-3"
        >
          {stat.icon && (
            <stat.icon className="h-6 w-6 text-primary" />
          )}
          <div className="text-2xl sm:text-3xl font-bold gradient-text">
            {stat.value}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}