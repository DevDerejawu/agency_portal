'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Check, Sparkles, Server, Shield, Clock } from 'lucide-react';
import { cn } from '@/app/lib/utils';
import { useState } from 'react';
import { OrderModal } from '../OrderModal';
import { useAuth } from '@/app/hooks/useAuth';

export interface PricingCardProps {
  name: string;
  price: string;
  badge?: string;
  improvements: number;
  hostingCost: string;
  hostingProvider: string;
  bestFor: string;
  timeline: string;
  features: string[];
  cta: string;
  variant: 'default' | 'popular' | 'recommended';
}

export function PricingCard({
  name,
  price,
  badge,
  improvements,
  hostingCost,
  hostingProvider,
  bestFor,
  timeline,
  features,
  cta,
  variant,
}: PricingCardProps) {
  const [showOrderModal, setShowOrderModal] = useState(false);
  const {user} = useAuth()
  function formatPrice(price:string):string{
    return new Intl.NumberFormat("en-US").format(Number(price))
  }
  const variantStyles = {
    default: {
      card: 'border-border hover:border-primary/30',
      badgeVariant: 'default' as const,
      buttonVariant: 'outline' as const,
    },
    popular: {
      card: 'border-primary/50 shadow-lg shadow-primary/10 relative',
      badgeVariant: 'success' as const,
      buttonVariant: 'primary' as const,
    },
    recommended: {
      card: 'border-primary/40 shadow-md shadow-primary/5 relative',
      badgeVariant: 'warning' as const,
      buttonVariant: 'primary' as const,
    },
  };

  const styles = variantStyles[variant];

  // Get first 6 features for display
  const displayFeatures = features.slice(0, 6);
  const hasMoreFeatures = features.length > 6;

  function onCtaClick() {
    setShowOrderModal(true);
  }

  if (showOrderModal) {
    return (
      <OrderModal
        isOpen={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        tierName={name}
        tierPrice={Number(price)}
        userEmail={user?.email}
        userId={user?.id}
        isLoggedIn={!!user}
      />
    );
  }

  return (
    <Card
      hover
      className={cn(
        'relative flex flex-col transition-all duration-300',
        styles.card,
        variant === 'popular' && '-mt-4 md:-mt-6'
      )}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <Badge
            variant={styles.badgeVariant}
            className="px-4 py-1 text-xs uppercase tracking-wider shadow-sm"
          >
            {badge}
          </Badge>
        </div>
      )}

      {/* Popular Ribbon */}
      {variant === 'popular' && (
        <div className="absolute -right-1 -top-1 overflow-hidden w-20 h-20">
          <div className="absolute rotate-45 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider py-1 right-[-22px] top-[18px] w-24 text-center shadow-md">
            Popular
          </div>
        </div>
      )}

      <CardHeader>
        <CardTitle className="text-xl">{name}</CardTitle>

        {/* Price */}
        <div className="mt-3">
          <span className="text-4xl font-bold">ETB {formatPrice(price)}</span>
          <span className="text-sm text-muted-foreground ml-1">one-time</span>
        </div>

        {/* Payment Split */}
        <div className="mt-2 space-y-1 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Upfront (30%)</span>
            <span className="font-medium text-foreground">ETB {formatPrice((Number(price) * 0.3).toFixed(2))}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>On Completion (70%)</span>
            <span className="font-medium text-foreground">ETB {formatPrice((Number(price) * 0.7).toFixed(2))}</span>
          </div>
        </div>

        {/* Quick Info Row */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1.5 rounded-lg bg-muted/30 px-2.5 py-1.5">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-foreground">{timeline}</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-muted/30 px-2.5 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-foreground">{improvements} free</span>
          </div>
        </div>

        {/* Hosting Info - condensed */}
        <div className="mt-2 rounded-lg bg-muted/30 p-2.5 space-y-1 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Hosting:</span>
            <span className="font-medium text-foreground">{hostingProvider}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Cost:</span>
            <span className="font-medium text-foreground">{hostingCost}</span>
          </div>
        </div>

        {/* Best For */}
        <p className="mt-1.5 text-[10px] text-muted-foreground italic truncate">
          {bestFor}
        </p>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="space-y-2">
          {displayFeatures.map((feature, index) => {
            const isWarning = feature.includes('⚠️') || feature.includes('WARNING');
            const isHighlight = feature.includes('🛡️') || feature.includes('✅');

            return (
              <li
                key={index}
                className={cn(
                  'flex items-start gap-2.5 text-xs',
                  isWarning && 'text-yellow-700 font-medium',
                  isHighlight && 'text-green-600'
                )}
              >
                <Check
                  className={cn(
                    'h-3.5 w-3.5 mt-0.5 shrink-0',
                    isWarning && 'text-yellow-600',
                    isHighlight && 'text-green-600',
                    !isWarning && !isHighlight && 'text-primary'
                  )}
                />
                <span
                  className={cn(
                    'text-foreground/90',
                    isWarning && 'text-yellow-700',
                    isHighlight && 'text-green-700'
                  )}
                >
                  {feature}
                </span>
              </li>
            );
          })}
          {hasMoreFeatures && (
            <li className="flex items-start gap-2.5 text-xs text-muted-foreground">
              <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
              <span>+ {features.length - 6} more features</span>
            </li>
          )}
        </ul>
      </CardContent>

      <CardFooter>
        <Button
          variant={styles.buttonVariant}
          fullWidth
          className="gap-2"
          onClick={onCtaClick}
        >
          {cta}
        </Button>
      </CardFooter>
    </Card>
  );
}