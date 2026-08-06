'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2, Mail } from 'lucide-react';
import { signupSchema, SignupFormData } from '@/app/lib/schemas/auth';
import { signupAction } from '@/app/actions/signup';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Checkbox } from '@/app/components/ui/Checkbox';
import { Select } from '@/app/components/ui/Select';
import { SignupSuccess } from './SignupSuccess';
import { useAuth } from '@/app/hooks/useAuth';
import toast from 'react-hot-toast';



const roleOptions = [
  { value: 'founder', label: 'Agency Founder' },
  { value: 'agency_owner', label: 'Agency Owner' },
  { value: 'freelancer', label: 'Freelancer' },
  { value: 'student', label: 'Bootcamp Student' },
];

export function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const {user} = useAuth()
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid, isSubmitting},
    watch,
    setError,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema)
  });
  if (user) {
    router.replace('/dashboard');
    return; 
  }
  const password = watch('password');

  // Clear server error when user starts typing
  const handleFieldChange = () => {
    if (serverError) {
      setServerError(null);
    }
  };

  const onSubmit = async (data: SignupFormData) => {
    setServerError(null);
    setSuccessMessage(null);
    setEmail(data.email);

    try {
      // Create FormData for server action
      const formData = new FormData();
      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('email', data.email);
      formData.append('password', data.password);
      formData.append('confirmPassword', data.confirmPassword);
      formData.append('role', data.role);
      formData.append('agreeToTerms', data.agreeToTerms ? 'on' : '');
      const result = await signupAction({}, formData);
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
      setSuccessMessage(
        result.message || 'Account created! Please check your email to verify your account.'
      );
      toast.success(
        result.message || 'Account created! Please check your email to verify your account.'
      );  
      
    } catch (error) {
      setServerError('Network error. Please check your connection and try again.');
    }finally{
      setServerError(null);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
      {successMessage ? (
        

<SignupSuccess email ={email} type="signup"/>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Server Error */}
          {serverError && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
              <p className="text-sm text-destructive">{serverError}</p>
            </div>
          )}

          {/* First Name & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div onChange={handleFieldChange}>
              <Input
                label="First Name"
                placeholder="John"
                error={errors.firstName?.message}
                {...register('firstName')}
              />
            </div>
            <div onChange={handleFieldChange}>
              <Input
                label="Last Name"
                placeholder="Doe"
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>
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

          {/* Password */}
          <div className="relative" onChange={handleFieldChange}>
            <Input
              label="Password"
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
              label="Confirm Password"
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

          {/* Password Requirements - Live feedback */}
          

          {/* Role */}
          <div onChange={handleFieldChange}>
            <Select
              label="What best describes you?"
              options={roleOptions}
              error={errors.role?.message}
              {...register('role')}
            />
          </div>

          {/* Terms */}
          <div onChange={handleFieldChange}>
            <Checkbox
              label="I agree to the Terms of Service and Privacy Policy"
              error={errors.agreeToTerms?.message}
              {...register('agreeToTerms')}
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
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </Button>

          {/* Login Link */}
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Log in
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}