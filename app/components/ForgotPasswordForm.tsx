'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, ArrowLeft, CheckCircle } from 'lucide-react';
import { forgotPasswordSchema, ForgotPasswordFormData } from '@/app/lib/schemas/auth';
import { forgotPasswordAction } from '@/app/actions/forgot-password';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { set } from 'zod/v4';

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty, isValid },
    setError,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

const {user} = useAuth();
if(user) {
  router.replace('/dashboard');
} 
  // Clear server error when user starts typing
  const handleFieldChange = () => {
    if (serverError) {
      setServerError(null);
    }
  };

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const result = await forgotPasswordAction(data);

      if (result?.error) {
        // Check if it's a field error
        if (result.fieldErrors) {
          // Set field errors from server
          Object.entries(result.fieldErrors).forEach(([field, messages]) => {
            if (messages && messages.length > 0) {
              setError(field as any, {
                type: 'manual',
                message: messages[0],
              });
            }
          });
          return;
        }

        // General server error
        setServerError(result.error);
        toast.error(result.error);
        return;
      }

      // Success
      if (result?.success && result?.message) {
        setSuccessMessage(result.message);
        toast.success(result.message);
        return;
      }

    } catch (error) {
      setServerError('Network error. Please check your connection and try again.');
    }finally {
      setTimeout(() => {
        setServerError(null);
      }, 4000);
    }
  };

  // If success, show the success message
  if (successMessage) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="rounded-full bg-green-500/10 p-3">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">Check Your Email</h3>
            <p className="text-sm text-muted-foreground">
              {successMessage}
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Server Error */}
        {serverError && (
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
            <p className="text-sm text-destructive">{serverError}</p>
          </div>
        )}

        {/* Info Message */}
        <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
          <p className="text-sm text-blue-600">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {/* Email */}
        <div onChange={handleFieldChange}>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="lg"
          disabled={isSubmitting || !isDirty || !isValid}
          className="mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Reset Link...
            </>
          ) : (
            'Send Reset Link'
          )}
        </Button>

        {/* Back to Login Link */}
        <p className="text-center text-sm text-muted-foreground">
          <Link href="/login" className="text-primary hover:underline font-medium inline-flex items-center gap-1">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </p>
      </form>
    </div>
  );
}