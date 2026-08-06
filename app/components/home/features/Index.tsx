import {
  Zap,
  Shield,
  Rocket,
  Globe,
  Code,
  Users,
} from 'lucide-react';
import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { FeatureHeader } from './FeatureHeader';
import { FeatureGrid } from './FeatureGrid';
import { FeatureCard } from './FeatureCard';
import { FeatureStats } from './FeatureStats';

const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Fast & Professional Website",
    description:
      "Modern websites optimized for speed, helping your agency create a strong first impression for potential clients.",
    variant: "primary" as const,
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Reliable Hosting",
    description:
      "Your website is hosted on reliable infrastructure designed to keep your business online and accessible.",
    variant: "default" as const,
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Quick Launch",
    description:
      "Get your agency website ready quickly without spending weeks learning technical setup and deployment.",
    variant: "default" as const,
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Affordable Local Hosting",
    description:
      "Use local hosting options with ETB payment support and avoid international payment difficulties.",
    variant: "default" as const,
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "Easy Content Updates",
    description:
      "Update your website information, services, and promotions without needing advanced technical skills.",
    variant: "default" as const,
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Built for Digital Marketers",
    description:
      "Designed for students and new agency owners who want to start attracting clients online.",
    variant: "muted" as const,
  },
];

export interface FeaturesProps {
  showStats?: boolean;
  columns?: 2 | 3 | 4;
}

export  function Features({ showStats = true, columns = 3 }: FeaturesProps) {


  

  return (
    <Section spacing="md" background="muted" id="features" className="scroll-mt-20">
      <Container>
        <FeatureHeader
          badge="✨ Built for Digital Marketing Agencies"
          title="Start Your Agency With Confidence"
          description="Get a modern, professional website designed for freelancers and new agency owners who want to showcase their skills and attract potential clients."
          />

        <div className="mt-12">
          <FeatureGrid columns={columns}>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                variant={feature.variant}
              />
            ))}
          </FeatureGrid>
        </div>

        {showStats && (
          <div className="mt-16">
            <FeatureStats />
          </div>
        )}
      </Container>
    </Section>
  );
}