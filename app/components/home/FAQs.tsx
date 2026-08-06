'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { Card } from '@/app/components/ui/Card';
import { cn } from '@/app/lib/utils';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is AgencyPortal?',
    answer:
      'AgencyPortal provides professional website packages for digital marketing students, freelancers, and agency owners. We help you build a modern online presence to showcase your services and attract potential clients.',
  },
  {
    question: 'How long does it take to complete my website?',
    answer:
      'Delivery time depends on your selected package. Most projects are completed within 2 to 4 weeks. We will keep you informed about the progress throughout the project.',
  },
  {
    question: 'How does payment work?',
    answer:
      'Projects begin with a 30% upfront payment. The remaining 70% is paid after the website is completed and you approve the final result. Hosting fees, when applicable, are separate from the website package.',
  },
  {
    question: 'Can I request a refund?',
    answer:
      'The 30% upfront payment can be refunded if you submit a refund request within 24 hours of payment. After the website has been completed and the final 70% payment is made, refunds are no longer available. Please see our Refund Policy for the complete process.',
  },
  {
  question: 'Do I need any coding experience?',
  answer:
    'No. We build and deploy your website for you. Editing options depend on the package you choose. Some packages include editable content for updating existing text and images, while others are delivered as fixed websites where content changes require our assistance.',
},
  {
  question: 'What hosting options are available?',
  answer:
    'We recommend hosting based on your selected package, including Vercel, Yegara Shared Hosting, or managed cloud platforms. If you already have a preferred hosting provider, we can discuss using it where appropriate. For custom VPS deployments, the server setup and management are the client\'s responsibility, while we provide the completed application. If you choose a supported managed hosting platform, we can handle the deployment for you.',
},
  {
    question: 'Do I own my website?',
    answer:
      'Yes. After the project is completed and the final payment has been received, you own your website. If your package includes source code delivery, it will be transferred to you after completion.',
  },
  {
  question: 'What happens after I place an order?',
  answer:
    'After placing your order, upload proof of your 30% upfront payment. Once your payment is verified, we review your project details and begin development. We will keep you informed throughout the project until your website is ready for review and final approval.',
},
];

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section spacing="md" background="default" id="faqs" className="scroll-mt-20">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Everything you need to know about launching your agency website
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <Card
                key={index}
                className={cn(
                  'border-border transition-all duration-200 cursor-pointer',
                  isOpen && 'border-primary/30 shadow-sm'
                )}
                onClick={() => toggleFAQ(index)}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-semibold text-foreground pr-4">
                      {faq.question}
                    </h3>
                    <button
                      className="shrink-0 mt-0.5 p-1 rounded-lg hover:bg-muted transition-colors"
                      aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                  </div>

                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-200 ease-in-out',
                      isOpen ? 'max-h-96 mt-3 opacity-100' : 'max-h-0 opacity-0'
                    )}
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}