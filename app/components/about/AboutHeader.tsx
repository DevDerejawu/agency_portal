import { Building2, Globe, Award, Target } from 'lucide-react';

export function AboutHeader() {
  const stats = [
    { icon: Globe, value: '20+', label: 'Websites Launched' },
    { icon: Building2, value: '5', label: 'Website Packages' },
    { icon: Award, value: '100%', label: 'Client Satisfaction' },
    { icon: Target, value: '24hrs', label: 'Quick Deployment' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          About <span className="gradient-text">AgencyPortal</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We help bootcamp founders launch professional agency websites 
          in 24 hours — without the WordPress headaches.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center p-4 rounded-lg border border-border bg-card">
            <div className="flex justify-center mb-2">
              <stat.icon className="h-6 w-6 text-primary" />
            </div>
            <div className="text-2xl font-bold gradient-text">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}