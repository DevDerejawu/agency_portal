import { Shield, CreditCard, Zap } from 'lucide-react';

const indicators = [
  {
    icon: Zap,
    label: '100% Uptime Guarantee',
  },
  {
    icon: CreditCard,
    label: 'Pricing in ETB',
  },
  {
    icon: Shield,
    label: '24 Grace Hours Refund Policy',
  },
] as const;

export function HeroTrustIndicators() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
      {indicators.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}