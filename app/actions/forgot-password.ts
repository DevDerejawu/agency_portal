'use server';
import { forgotPasswordSchema, ForgotPasswordFormData } from '@/app/lib/schemas/auth';
import { createClient } from '@/app/lib/supabase/action';

export type ForgotPasswordActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: {
    email?: string[];
    [key: string]: string[] | undefined;
  };
  message?: string;
};

export async function forgotPasswordAction(
  data: ForgotPasswordFormData
): Promise<ForgotPasswordActionState> {
  // Validate with Zod using safeParse
  const validationResult = forgotPasswordSchema.safeParse(data);

  // Handle validation errors
  if (!validationResult.success) {
    const fieldErrors: ForgotPasswordActionState['fieldErrors'] = {};
    
    validationResult.error.errors.forEach((err) => {
      const path = err.path[0] as keyof ForgotPasswordActionState['fieldErrors'];
      if (path) {
        if (!fieldErrors[path]) {
          fieldErrors[path] = [];
        }
        fieldErrors[path]?.push(err.message);
      }
    });

    return {
      error: 'Please fix the errors below.',
      fieldErrors,
    };
  }

  // Get validated data
  const validated = validationResult.data;

  try {
    // Create Supabase client
    const supabase = await createClient();

    // Send password reset email
    const { error } = await supabase.auth.resetPasswordForEmail(validated.email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
    });

    if (error) {
      // Handle specific Supabase errors
      if (error.message.includes('User not found')) {
        // For security, don't reveal if user exists or not
        return {
          success: true,
          message: 'If an account exists with this email, you will receive a password reset link.',
        };
      }

      return {
        error: error.message || 'Something went wrong. Please try again.',
      };
    }

    // Success - always show the same message for security
    return {
      success: true,
      message: 'If an account exists with this email, you will receive a password reset link.',
    };

  } catch (error) {
    console.error('Forgot password error:', error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}