// /app/page.tsx
import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { HeroBanner } from '@/app/components/home/hero/Banner';
import { HeroHeadline } from '@/app/components/home/hero/Headline';
import { HeroCTAs } from '@/app/components/home/hero/CTAs';
import { HeroTrustIndicators } from '@/app/components/home/hero/TrustIndicators';
import { HeroImage } from '@/app/components/home/hero/HeroImage';
import { Navbar } from '@/app/components/home/Navbar';
import { Features } from '@/app/components/home/features/Index';
import { Pricing } from '@/app/components/home/pricing/Index';
import { Footer } from '@/app/components/home/Footer';
import { HowItWorks } from './components/home/howItWorks';
import { FAQs } from '@/app/components/home/FAQs';
export default function HomePage() {
  
  return (
    <>
      <Navbar/>
      <main>
        <Section spacing="sm" background="default" className="relative overflow-hidden">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-8 order-2 lg:order-1">
                <HeroBanner />
                <HeroHeadline/>
                <HeroCTAs />
                <HeroTrustIndicators />
              </div>
              <div className="order-1 lg:order-2">
                <HeroImage src="/images/hero-dashboard.jpg" alt="Dashboard" />
              </div>
            </div>
          </Container>
           
        </Section>
        <Features showStats columns={3} />
        <HowItWorks />
        <Pricing />
        <FAQs />
      </main>
      <Footer />
    </>
  );
}