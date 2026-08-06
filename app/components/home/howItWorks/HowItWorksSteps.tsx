'use client';

import {
  UserPlus,
  Package,
  FileText,
  CreditCard,
  Rocket,
  CheckCircle,
} from 'lucide-react';
import { HowItWorksStep } from './HowItWorksStep';

const steps = [
  {
    number: 1,
    title: 'Sign Up / Login',
    description: 'Create your account or log in to get started. We\'ll save your progress so you can come back anytime.',
    icon: <UserPlus className="h-5 w-5" />,
    color: 'primary' as const,
  },
  {
    number: 2,
    title: 'Choose Your Package',
    description: 'Browse our 5 website packages. Select the one that fits your agency needs and budget.',
    icon: <Package className="h-5 w-5" />,
    color: 'default' as const,
  },
  {
    number: 3,
    title: 'Place Your Order',
    description: 'Fill in your project requirements and contact details. No upfront payment needed to start.',
    icon: <FileText className="h-5 w-5" />,
    color: 'warning' as const,
  },
  {
    number: 4,
    title: 'Track Your Project',
    description: 'Monitor your project status in the dashboard. See real-time updates on your website build.',
    icon: <CheckCircle className="h-5 w-5" />,
    color: 'success' as const,
  },
];

const paymentSteps = [
  {
    number: 5,
    title: 'Pay 30% to Kick Off',
    description: 'Once you approve the design, pay 30% upfront. We\'ll start building your website immediately.',
    icon: <CreditCard className="h-5 w-5" />,
    color: 'warning' as const,
  },
  {
    number: 6,
    title: 'Pay 70% on Completion',
    description: 'Review the final website. Pay the remaining 70% when you\'re 100% satisfied.',
    icon: <Rocket className="h-5 w-5" />,
    color: 'success' as const,
  },
];

export function HowItWorksSteps() {
  return (
    <div className="space-y-12">
      {/* Main Steps - First 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div key={step.number} className="group">
            <HowItWorksStep
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
              color={step.color}
            />
          </div>
        ))}
      </div>

      {/* Flow Arrow */}
      <div className="flex justify-center">
        <div className="flex items-center gap-4 text-muted-foreground">
          <span className="text-sm font-medium">Order Placed</span>
          <div className="flex items-center gap-1">
            <span className="h-px w-8 bg-muted-foreground/30" />
            <span className="text-xs">↓</span>
            <span className="h-px w-8 bg-muted-foreground/30" />
          </div>
          <span className="text-sm font-medium">Project Starts</span>
        </div>
      </div>

      {/* Payment Steps - Last 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {paymentSteps.map((step) => (
          <div key={step.number} className="group">
            <HowItWorksStep
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
              color={step.color}
            />
          </div>
        ))}
      </div>

      {/* Visual Flow Indicator */}
      <div className="flex justify-center mt-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>📝 Order</span>
          <span className="text-primary">→</span>
          <span>🎨 Design</span>
          <span className="text-primary">→</span>
          <span>💻 Build</span>
          <span className="text-primary">→</span>
          <span>✅ Review</span>
          <span className="text-primary">→</span>
          <span>🚀 Launch</span>
        </div>
      </div>
    </div>
  );
}