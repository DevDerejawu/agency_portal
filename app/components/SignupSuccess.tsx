'use client';
import { useState } from 'react';
import { Mail } from 'lucide-react';
import { resendVerificationAction } from '@/app/actions/resend-verification';

export function SignupSuccess({ email }: { email: string }) {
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

  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-green-500/20 p-3">
            <Mail className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-green-700 mb-1">
          Check Your Email
        </h3>
        <p className="text-sm text-green-600 max-w-sm mx-auto">
          We've sent a verification link to <strong>{email}</strong>.
          Please check your inbox and click the link to continue.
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