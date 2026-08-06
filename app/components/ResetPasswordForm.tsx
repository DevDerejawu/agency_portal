'use client';
import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';
import { createClient } from '@/app/lib/supabase/client';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { resetPasswordAction } from '../actions/reset-password';
import toast from 'react-hot-toast';

// Password validation schema for reset
const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

interface ResetPasswordFormProps {
  code:string
}

export function ResetPasswordForm({ code }: ResetPasswordFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty, isValid },
    watch,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });
useEffect(() => {
  async function validateReset() {
    const { data, error } = await resetPasswordAction(code);

    if (error || !data?.user) {
      router.replace('/login?reset=expired');
    }

    setUserEmail(data?.user?.email);
  }

  validateReset();

}, [code, router]);
  const password = watch('password');
  
  


  // Clear server error when user starts typing
  const handleFieldChange = () => {
    if (serverError) {
      setServerError(null);
    }
  };

  const onSubmit = async (data: ResetPasswordFormData) => {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const supabase = createClient();
      
      // Update the user's password
      const { error } = await supabase.auth.updateUser({
        password: data.password,
      });

      if (error) {
        toast.error(error.message);
        setServerError(error.message);
        return;
      }

      // Success
      setSuccessMessage('Your password has been reset successfully!');
      toast.success('Your password has been reset successfully!');
      
      // Redirect to dashboard after delay
      setTimeout(() => {
        router.push('/dashboard');
      }, 3000);

    } catch (error) {
      setServerError('Network error. Please check your connection and try again.');
    }finally{
      setTimeout(() => {
        setServerError(null);
      }, 4000);
    }
  };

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
            <h3 className="text-xl font-semibold text-foreground">Password Reset Successfully</h3>
            <p className="text-sm text-muted-foreground">
              {successMessage}
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
          >
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
      {userEmail && (
        <div className="mb-4 rounded-lg bg-muted/30 p-3 text-sm">
          <span className="text-muted-foreground">Resetting password for:</span>
          <span className="font-medium text-foreground ml-1">{userEmail}</span>
        </div>
      )}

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
            Enter your new password below. Make sure it's strong and secure.
          </p>
        </div>

        {/* Password */}
        <div className="relative" onChange={handleFieldChange}>
          <Input
            label="New Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
            error={errors.password?.message}
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* Password Requirements */}
        {password && password.length > 0 && (
          <div className="text-xs text-muted-foreground space-y-1">
            <p className={password.length >= 8 ? 'text-green-600' : ''}>
              • {password.length >= 8 ? '✓' : '○'} At least 8 characters
            </p>
            <p className={/[A-Z]/.test(password) && /[a-z]/.test(password) ? 'text-green-600' : ''}>
              • {/[A-Z]/.test(password) && /[a-z]/.test(password) ? '✓' : '○'} Contains uppercase and lowercase
            </p>
            <p className={/[0-9]/.test(password) ? 'text-green-600' : ''}>
              • {/[0-9]/.test(password) ? '✓' : '○'} Contains at least one number
            </p>
            <p className={/[^A-Za-z0-9]/.test(password) ? 'text-green-600' : ''}>
              • {/[^A-Za-z0-9]/.test(password) ? '✓' : '○'} Contains at least one special character
            </p>
          </div>
        )}

        {/* Confirm Password */}
        <div className="relative" onChange={handleFieldChange}>
          <Input
            label="Confirm New Password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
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
              Resetting Password...
            </>
          ) : (
            'Reset Password'
          )}
        </Button>
      </form>
    </div>
  );
}