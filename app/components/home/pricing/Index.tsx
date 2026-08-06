import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { PricingHeader } from './PricingHeader';
import { PricingCard } from './PricingCard';

const pricingData = [
  {
    id: "cloud-lander",
    name: "Cloud Lander",
    price: "9000",
    badge: "Best Value",
    improvements: 3,
    hostingCost: "Free",
    hostingProvider: "Vercel",
    bestFor: "Students and new digital marketing agencies",
    timeline: "2 Weeks",
    features: [
      "Professional business website",
      "Free cloud hosting",
      "Fast loading and mobile responsive",
      "Contact form and social media links",
      "3 free revision requests",
    ],
    cta: "Order Now",
    variant: "default" as const,
  },

  {
    id: "cloud-dynamic",
    name: "Cloud Dynamic",
    price: "11000",
    badge: "Popular",
    improvements: 5,
    hostingCost: "Free",
    hostingProvider: "Vercel",
    bestFor: "Businesses that want to update website content themselves",
    timeline: "2 Weeks",
    features: [
      "Everything in Cloud Lander",
      "Edit text and images without coding",
      "Easy-to-use content dashboard",
      "Perfect for promotions and offers",
      "5 free revision requests",
    ],
    cta: "Order Now",
    variant: "popular" as const,
  },

  {
    id: "viral-local-lander",
    name: "Local Business",
    price: "12000",
    badge: "Unlimited Hosting",
    improvements: 3,
    hostingCost: "3,800+ ETB / Year",
    hostingProvider: "Yegara",
    bestFor: "Businesses expecting consistent local traffic",
    timeline: "3 Weeks",
    features: [
      "Professional business website",
      "Unlimited hosting bandwidth",
      "Local hosting paid in ETB",
      "Reliable website performance",
      "3 free revision requests",
    ],
    cta: "Order Now",
    variant: "recommended" as const,
  },

  {
    id: "safe-local-business",
    name: "Local Business Plus",
    price: "15000",
    badge: "Recommended",
    improvements: 8,
    hostingCost: "4,800 ETB / Year",
    hostingProvider: "Yegara",
    bestFor: "Growing agencies that need editable content",
    timeline: "1 Month",
    features: [
      "Everything in Local Business",
      "Update text and images anytime",
      "Unlimited hosting bandwidth",
      "Local hosting paid in ETB",
      "8 free revision requests",
    ],
    cta: "Order Now",
    variant: "default" as const,
  },

  {
    id: "fullstack-enterprise",
    name: "Custom Web Application",
    price: "55000",
    badge: "Custom Solution",
    improvements: 12,
    hostingCost: "Depends on Project",
    hostingProvider: "Cloud or VPS",
    bestFor: "Businesses that need custom systems beyond a marketing website",
    timeline: "6–8 Weeks",
    features: [
      "Custom web application",
      "Admin dashboard",
      "Database integration",
      "User accounts and authentication",
      "Custom business features",
      "Deployment support",
      "12 free revision requests",
    ],
    cta: "Book Consultation",
    variant: "default" as const,
  },
];

export async function Pricing() {

  return (
    <Section spacing="sm" background="default" id="pricing" className="scroll-mt-20">
      <Container>
        <PricingHeader
          badge="💰 Pricing"
          title="Choose Your Launch Package"
          description="Fixed one-time payment. 30% upfront, 70% at website completion. Free improvements included."
        />

        {/* Single unified grid - all 5 tiers in one row on large screens */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6">
          {pricingData.map((tier) => (
            <PricingCard
              key={tier.id}
              name={tier.name}
              price={tier.price}
              badge={tier.badge}
              improvements={tier.improvements}
              hostingCost={tier.hostingCost}
              hostingProvider={tier.hostingProvider}
              bestFor={tier.bestFor}
              timeline={tier.timeline}
              features={tier.features}
              cta={tier.cta}
              variant={tier.variant}
            />
          ))}
        </div>

        {/* Payment Info */}
        <p className="text-center text-sm text-muted-foreground mt-10">
  ⚡ All packages include deployment and 7-day post-launch support.
  <br />
  💳 Payment: 30% upfront to start, 70% after project completion approval.
  <br />
  ⏱️ Timeline: Usually 2-4 weeks depending on the selected package.
</p>
      </Container>
    </Section>
  );
}