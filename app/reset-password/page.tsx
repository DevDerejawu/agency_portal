import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ResetPasswordForm } from '@/app/components/ResetPasswordForm';

export const metadata: Metadata = {
  title: 'Reset Password - AgencyPortal',
  description: 'Create a new password for your account',
};

interface ResetPasswordPageProps {
  searchParams: Promise<{
    code?: string;
  }>;
}
export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const code = params?.code;

  console.log('search params',searchParams);

  // If no code in URL, redirect to login
  if (!code) {
    redirect('/login?reset=invalid');
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Create <span className="gradient-text">New Password</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Enter your new password below
          </p>
        </div>
        <ResetPasswordForm code={code} />
      </div>
    </div>
  );
}