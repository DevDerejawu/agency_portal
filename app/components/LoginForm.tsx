'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { loginSchema, LoginFormData } from '@/app/lib/schemas/auth';
import { loginAction } from '@/app/actions/login';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { SignupSuccess } from './SignupSuccess';
import { useAuth } from '@/app/hooks/useAuth';

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const {user} = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty, isValid },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  if (user) {
    router.replace('/dashboard');
    return;
    
  }

  // Clear server error when user starts typing
  const handleFieldChange = () => {
    if (serverError) {
      setServerError(null);
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    setEmail(data.email);

    try {
      const result = await loginAction(data);

      if (result?.error) {
        // Check if it's a field error
        if (result.fieldErrors) {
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

        setServerError(result.error);
        return;
      }

      router.push('/dashboard');

    } catch (error) {
      setServerError('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
     {/* Verification Success */}
      
      

      {/* Email Not Confirmed */}
      {serverError==='Your email not confirmed, please get verifcation link and reset now.' && (
        <SignupSuccess email={email} />
      )}

      
     
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Server Error */}
        {serverError && (
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
            <p className="text-sm text-destructive">{serverError}</p>
          </div>
        )}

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

        {/* Password */}
        <div className="relative" onChange={handleFieldChange}>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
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

        {/* Forgot Password Link */}
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-primary hover:underline font-medium"
          >
            Forgot password?
          </Link>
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
              Logging in...
            </>
          ) : (
            'Log In'
          )}
        </Button>

        {/* Signup Link */}
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary hover:underline font-medium">
            Create one now
          </Link>
        </p>
      </form>
    </div>
  );
}