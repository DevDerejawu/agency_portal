import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/app/components/ui/Container';
import {
  Clock,
  Shield,
  CheckCircle,
  XCircle,
  CreditCard,
  CalendarDays,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/Card';
import { Badge } from '@/app/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Refund Policy - AgencyPortal',
  description: 'Refund policy for AgencyPortal website packages',
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight">
              <span className="gradient-text">Refund</span> Policy
            </h1>

            <p className="text-muted-foreground mt-2">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>

            <div className="mt-4 flex justify-center">
              <Badge
                variant="outline"
                className="px-4 py-1.5 text-sm border-primary/30"
              >
                💰 24-Hour Deposit Refund Window
              </Badge>
            </div>
          </div>

          {/* Key Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <Card className="border-border">
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />

                <h3 className="font-semibold text-sm">
                  24-Hour Request Window
                </h3>

                <p className="text-xs text-muted-foreground">
                  Applies only to the 30% upfront payment
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-4 text-center">
                <CreditCard className="h-8 w-8 text-primary mx-auto mb-2" />

                <h3 className="font-semibold text-sm">
                  30% Upfront Payment
                </h3>

                <p className="text-xs text-muted-foreground">
                  Eligible for refund if requested within 24 hours
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-4 text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-2" />

                <h3 className="font-semibold text-sm">
                  Final Payment
                </h3>

                <p className="text-xs text-muted-foreground">
                  The 70% completion payment is not refundable after approval
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Policy */}
          <div className="space-y-6">

            {/* 30% Refund Section */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-green-600">✅</span>
                30% Upfront Payment — Refund Policy
              </h2>

              <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-6 space-y-4">

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-green-500/10 p-2 shrink-0 mt-0.5">
                    <CalendarDays className="h-5 w-5 text-green-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      24-Hour Refund Period
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      After making the 30% upfront payment, you may request a
                      refund within 24 hours if you decide not to continue with
                      the project.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-green-500/10 p-2 shrink-0 mt-0.5">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Full Deposit Refund
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Approved refund requests submitted within the 24-hour
                      period will receive a full refund of the 30% upfront
                      payment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-yellow-500/10 p-2 shrink-0 mt-0.5">
                    <Clock className="h-5 w-5 text-yellow-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Refund Processing
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Refunds will be processed after verification of the
                      payment details provided in your refund request.
                    </p>
                  </div>
                </div>

              </div>
            </section>
                        {/* 70% Completion Payment Section */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-red-600">❌</span>
                70% Completion Payment — Non-Refundable
              </h2>

              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-6 space-y-4">

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-red-500/10 p-2 shrink-0 mt-0.5">
                    <XCircle className="h-5 w-5 text-red-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Paid After Completion Approval
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      The remaining 70% payment is made after the website is
                      completed and you approve the final project delivery.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-red-500/10 p-2 shrink-0 mt-0.5">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      No Refund After Final Approval
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Since the final payment is made after completion and
                      approval of the website, the 70% completion payment is
                      not refundable.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-blue-500/10 p-2 shrink-0 mt-0.5">
                    <Shield className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Review Before Final Payment
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      You can review the completed website and request included
                      revisions before making the final payment.
                    </p>
                  </div>
                </div>

              </div>
            </section>


            {/* Comparison Table */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                Refund Summary
              </h2>

              <div className="rounded-lg border border-border bg-card overflow-hidden">

                <div className="grid grid-cols-3 bg-muted/30 p-3 font-semibold text-sm">
                  <div>Payment</div>
                  <div>Refund Status</div>
                  <div>Time Limit</div>
                </div>

                <div className="grid grid-cols-3 p-3 text-sm border-t border-border items-center">
                  <div className="font-medium">
                    30% Upfront Payment
                  </div>

                  <div className="text-green-600 font-medium">
                    ✅ Refundable
                  </div>

                  <div className="text-muted-foreground">
                    Within 24 hours
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3 text-sm border-t border-border items-center bg-muted/5">
                  <div className="font-medium">
                    70% Completion Payment
                  </div>

                  <div className="text-red-600 font-medium">
                    ❌ Not Refundable
                  </div>

                  <div className="text-muted-foreground">
                    After approval
                  </div>
                </div>

              </div>
            </section>


            {/* Refund Request Process */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                How to Request a Refund
              </h2>

              <div className="rounded-lg border border-border bg-card p-6 space-y-4">

                <p className="text-sm text-muted-foreground">
                  To request a refund for your 30% upfront payment, follow these
                  steps:
                </p>

                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to the AgencyPortal homepage.
                  </li>

                  <li>
                    Click <span className="font-medium text-foreground">Contact Us </span>
                    from the navigation bar.
                  </li>

                  <li>
                    Enter the same email address you used when creating your
                    project.
                  </li>

                  <li>
                    In the message field, explain your refund request and
                    include the required details.
                  </li>

                  <li>
                    At the end of your message, add your phone number in this
                    format:
                    <br />
                    <span className="font-medium text-foreground">
                      Phone: 09/07*********
                    </span>
                  </li>
                </ol>
                
                <span className="text-xl">OR Click </span> 
              
                <Link href="/about" className="text-blue-300">Contact Us</Link>

              </div>
            </section>
                        {/* Refund Request Notes */}
            <section>
              <div className="rounded-lg border border-border bg-muted/20 p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  ⚡ Refund requests must be submitted within 24 hours of the
                  30% upfront payment. Requests submitted after this period are
                  not eligible for a refund.
                </p>
              </div>
            </section>


            {/* Bottom Navigation */}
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
      </Container>
    </div>
  );
}