import { Metadata } from 'next';
import { AboutHeader } from '@/app/components/about/AboutHeader';
import { ContactInfo } from '@/app/components/about/ContactInfo';
import { ContactForm } from '@/app/components/about/ContactForm';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'About Us - AgencyPortal',
  description: 'Learn about AgencyPortal and get in touch with our team',
};

export default async function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="space-y-12">
      <AboutHeader />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
    <div className="flex sm:flex-row justify-between md:gap-4 pt-4 border-t border-border">

              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                ← Back to Home
              </Link>

              <Link
                href="/privacy-and-terms"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy & Terms →
              </Link>

            </div>
      </div>
       
    </div>
  );
}