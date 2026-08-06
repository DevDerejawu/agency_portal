import { Metadata } from 'next';
import { SignupForm } from '@/app/components/SignupForm';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sign Up - AgencyPortal',
  description: 'Create your account and launch your agency website',
};

export default async function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Create Your <span className="gradient-text">Account</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Launch your agency website in 24 hours
          </p>
        </div>
        <SignupForm />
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