'use client';

import { useState } from 'react';
import { Mail, AlertCircle, User } from 'lucide-react';
import { resendVerificationAction } from '@/app/actions/resend-verification';

interface SignupSuccessProps {
  email: string;
  type?: 'signup' | 'login';
}

export function SignupSuccess({ email, type = 'signup' }: SignupSuccessProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResend = async () => {
    setIsLoading(true);
    setError(null);
    setMessage(null);

    const result = await resendVerificationAction(email);

    if (result.error) {
      setError(result.error);
    } else if (result.success) {
      setMessage(result.message || 'Verification email resent!');
    }

    setIsLoading(false);
  };

  const getContent = () => {
    switch (type) {
      case 'login':
        return {
          icon: <AlertCircle className="h-8 w-8 text-yellow-600" />,
          bgColor: 'bg-yellow-500/10 border-yellow-500/20',
          titleColor: 'text-yellow-700',
          textColor: 'text-yellow-600',
          title: 'Email Not Verified',
          description: (
            <>
              Your email <strong>{email}</strong> is not verified yet.
              Please check your inbox for the verification link or request a new one below.
            </>
          ),
        };

      default: 
        return {
          icon: <Mail className="h-8 w-8 text-green-600" />,
          bgColor: 'bg-green-500/10 border-green-500/20',
          titleColor: 'text-green-700',
          textColor: 'text-green-600',
          title: 'Check Your Email',
          description: (
            <>
              We've sent a verification link to <strong>{email}</strong>.
              Please check your inbox and click the link to continue.
            </>
          ),
        };
    }
  };

  const content = getContent();

  return (
    <div className="space-y-4">
      <div className={`rounded-lg border ${content.bgColor} p-6 text-center`}>
        <div className="flex justify-center mb-4">
          <div className={`rounded-full p-3 ${content.bgColor}`}>
            {content.icon}
          </div>
        </div>
        <h3 className={`text-lg font-semibold ${content.titleColor} mb-1`}>
          {content.title}
        </h3>
        <p className={`text-sm ${content.textColor} max-w-sm mx-auto`}>
          {content.description}
        </p>
      </div>

      {error && <p className="text-sm text-destructive text-center">{error}</p>}
      {message && <p className="text-sm text-green-600 text-center">{message}</p>}

      <p className="text-center text-sm text-muted-foreground">
        Didn't receive the email?{' '}
        <button
          onClick={handleResend}
          disabled={isLoading}
          className="text-primary hover:underline font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Resend verification'}
        </button>
      </p>
    </div>
  );
}