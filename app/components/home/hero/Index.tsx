// /components/sections/Hero/index.tsx
import { HeroBanner } from './Banner';
import { HeroHeadline } from './Headline';
import { HeroCTAs } from './CTAs';
import { HeroTrustIndicators } from './TrustIndicators';
import { HeroImage } from './HeroImage';
import { Section } from '@/app/components/ui/Section';

interface HeroProps {
  imageSrc?: string;
  imageAlt?: string;
}

export function Hero({
  imageSrc = '/images/hero-dashboard.jpg',
  imageAlt = 'Digital marketing agency dashboard showing analytics and growth'
}: HeroProps) {
  return (
    <Section
      spacing="xl"
      background="default"
      className="relative overflow-hidden"
      decorative={
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div className="space-y-8 order-2 lg:order-1">
          <HeroBanner />
          <HeroHeadline/>
          <HeroCTAs />
          <HeroTrustIndicators />
        </div>

        {/* Right Image */}
        <div className="order-1 lg:order-2">
          <HeroImage src={imageSrc} alt={imageAlt} />
        </div>
      </div>
    </Section>
  );
}