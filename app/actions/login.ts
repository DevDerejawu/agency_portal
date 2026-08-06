'use server'
import { loginSchema, LoginFormData } from '@/app/lib/schemas/auth';
import { createClient } from '../lib/supabase/action';
import { redirect } from 'next/navigation';
export type LoginActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: {
    email?: string[];
    password?: string[];
    [key: string]: string[] | undefined;
  };
  message?: string;
};
export async function loginAction(data: LoginFormData): Promise<LoginActionState> {
  // Validate with Zod using safeParse
  const validationResult = loginSchema.safeParse(data);
  // Handle validation errors
  if (!validationResult.success) {
    const fieldErrors: LoginActionState['fieldErrors'] = {};
    validationResult.error.errors.forEach((err) => {
      const path = err.path[0] as keyof LoginActionState['fieldErrors'];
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

    // Sign in
    const { data, error } = await supabase.auth.signInWithPassword({
      email: validated.email,
      password: validated.password,
    });

    if (error) {
      // Handle specific Supabase errors
      if (error.message.includes('Invalid login credentials')) {
        return {
          error: 'Invalid email or password. Please try again.',
        };
      }
      
      if (error.message.includes('Email not confirmed')) {
        return {
          error: 'Your email not confirmed, please get verifcation link and reset now.',
        };
      }

      return {
        error: error.message || 'Something went wrong. Please try again.',
      };
    }

    // Success - redirect to dashboard
    redirect('/dashboard');

  } catch (error) {
    console.error('Login error:', error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}