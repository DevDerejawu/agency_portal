import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/app/components/ui/Container';
import { Section } from '@/app/components/ui/Section';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy & Terms - AgencyPortal',
  description: 'Privacy Policy and Terms of Service for AgencyPortal',
};

export default function PrivacyAndTermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight">
              Privacy Policy & <span className="gradient-text">Terms</span>
            </h1>
            <p className="text-muted-foreground mt-2">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Privacy Policy Section */}
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                Privacy Policy
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At AgencyPortal, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.
                </p>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">1. Information We Collect</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li><strong>Account Information:</strong> Name, email address, phone number</li>
                    <li><strong>Project Information:</strong> Website requirements, design preferences</li>
                    <li><strong>Payment Information:</strong> Bank transfer references and payment confirmations</li>
                    <li><strong>Usage Data:</strong> How you interact with our platform</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">2. How We Use Your Information</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>To provide and maintain our services</li>
                    <li>To process payments and confirm transactions</li>
                    <li>To communicate with you about your project</li>
                    <li>To improve our platform and user experience</li>
                    <li>To send you important updates and notifications</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">3. Data Storage & Security</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Your data is stored securely on Supabase with industry-standard encryption</li>
                    <li>We never share your personal information with third parties without your consent</li>
                    <li>You can request deletion of your data at any time</li>
                    <li>All payment proofs are stored securely in private storage buckets</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Terms of Service Section */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-primary" />
                Terms of Service
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  By using AgencyPortal, you agree to the following terms and conditions.
                </p>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">1. Our Service</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>We build and deliver static websites based on your selected package</li>
                    <li>All projects include deployment and 7-day post-launch support</li>
                    <li>Hosting fees are billed separately where applicable</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">2. Payment Terms</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>30% upfront payment is required to kick off the project</li>
                    <li>70% payment is due upon project completion</li>
                    <li>All payments are in Ethiopian Birr (ETB) via bank transfer</li>
                    <li>Refunds are handled according to our Refund Policy</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">3. Project Timeline</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Timelines vary by package: 2 weeks (Vercel) to 1 month (VPS)</li>
                    <li>We provide regular updates throughout the development process</li>
                    <li>You can track project status in your dashboard</li>
                    <li>Delays due to client feedback are accounted for in the timeline</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">4. Client Responsibilities</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Provide clear project requirements and feedback</li>
                    <li>Respond to our communications in a timely manner</li>
                    <li>You are responsible for your own hosting costs after deployment</li>
                  </ul>
                </div>
              </div>
            </section>

 <div className="flex sm:flex-row justify-between md:gap-4 pt-4 border-t border-border">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                ← Back to Home
              </Link>
              <Link href="/refund" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Refund →
              </Link>
            </div>
            {/* Bottom Note */}
            <div className="rounded-lg bg-muted/30 p-4 text-sm text-muted-foreground">
              <p>
                For any questions about these policies, please contact us at{' '}
                <a href="mailto:support@agencyportal.com" className="text-primary hover:underline">
                  devderejawu@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}