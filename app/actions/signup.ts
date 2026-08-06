'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { createClient } from '@/app/lib/supabase/action';
import { signupSchema } from '@/app/lib/schemas/auth';

export type SignupActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
    role?: string[];
    agreeToTerms?: string[];
    [key: string]: string[] | undefined; 
  };
  message?: string;
};

export async function signupAction(
  prevState: SignupActionState,
  formData: FormData
): Promise<SignupActionState> {
  // Extract form data
  const rawData = {
    firstName: formData.get('firstName') as string,
    lastName: formData.get('lastName') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    confirmPassword: formData.get('confirmPassword') as string,
    role: formData.get('role') as string,
    agreeToTerms: formData.get('agreeToTerms') === 'on',
  };

  // Validate with Zod using safeParse
  const validationResult = signupSchema.safeParse(rawData);

  // Handle validation errors
  if (!validationResult.success) {
    const fieldErrors: SignupActionState['fieldErrors'] = {};
    
    validationResult.error.errors.forEach((err) => {
      const path = err.path[0] as keyof SignupActionState['fieldErrors'];
      if (path) {
        if (!fieldErrors[path]) {
          fieldErrors[path] = [];
        }
        fieldErrors[path].push(err.message);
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

    // Sign up with metadata
    const { data, error } = await supabase.auth.signUp({
      email: validated.email,
      password: validated.password,
      options: {
        data: {
          first_name: validated.firstName,
          last_name: validated.lastName,
          role: validated.role,
          full_name: `${validated.firstName} ${validated.lastName}`,
          source: 'agency',
        },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
      },
    });

    if (error) {
      // Handle specific Supabase errors
      if (error.message.includes('User already registered')) {
        return {
          error: 'This email is already registered. Please log in instead.',
        };
      }
      
      return {
        error: error.message || 'Something went wrong. Please try again.',
      };
    }

    // Success
    return {
      success: true,
      message: 'Check your email for a verification link.',
    };

  } catch (error) {
    // Handle unexpected errors
    console.error('Signup error:', error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}