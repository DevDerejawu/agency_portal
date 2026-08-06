import { Card, CardContent } from '@/app/components/ui/Card';
import { Badge } from '@/app/components/ui/Badge';
import { CreditCard, Shield, Clock } from 'lucide-react';

export function HowItWorksPricingNote() {
  const features = [
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Pay 30% upfront to start your project and 70% after completion approval.",
  },
  {
    icon: Shield,
    title: "Verified Payments",
    description: "Submit your bank transfer receipt or payment screenshot for confirmation.",
  },
  {
    icon: Clock,
    title: "Clear Delivery Timeline",
    description: "Project delivery usually takes 2 weeks to 1 month depending on the package.",
  },
];

  return (
    <div className="mt-12 space-y-6">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center">
          <Badge variant="outline" className="px-4 py-1.5 text-sm bg-background border-primary/30">
            💰 Payment Summary
          </Badge>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feature) => (
          <Card key={feature.title} className="border-border hover:border-primary/30 transition-colors">
            <CardContent className="p-4 flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2 shrink-0 mt-0.5">
                <feature.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold">{feature.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {feature.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Note */}
      <div className="rounded-lg bg-muted/30 p-4 text-center text-sm text-muted-foreground">
        <p>
  ⚡ All packages include website deployment and 7-day post-launch support.
  Hosting costs are separate when required. <br /> After payment transfer, upload your
  receipt or transaction screenshot so we can confirm and begin your project.
</p>
      </div>
    </div>
  );
}