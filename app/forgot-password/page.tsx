import { Metadata } from 'next';
import { ForgotPasswordForm } from '@/app/components/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Forgot Password - AgencyPortal',
  description: 'Reset your password for your agency portal account',
};

export default async function ForgotPasswordPage() {  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Reset <span className="gradient-text">Password</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Enter your email to receive a password reset link
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}