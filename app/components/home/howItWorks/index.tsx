import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { HowItWorksHeader } from './HowItWorksHeader';
import { HowItWorksSteps } from './HowItWorksSteps';
import { HowItWorksPricingNote } from './HowItWorksPricingNote';

export function HowItWorks() {
  return (
    <Section spacing="md" background="default" id="how-it-works" className="scroll-mt-20">
      <Container>
        <HowItWorksHeader
          badge="📋 How It Works"
          title="Launch Your Agency in 4 Simple Steps"
          description="From signup to website launch — get your agency online in record time"
        />
        
        <HowItWorksSteps />
        
        <HowItWorksPricingNote />
      </Container>
    </Section>
  );
}