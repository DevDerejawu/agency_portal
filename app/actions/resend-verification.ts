'use server';

import { createClient } from '@/app/lib/supabase/action';

export async function resendVerificationAction(email: string) {
  try {
    const supabase = await createClient();

    // Resend verification email
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
      },
    });

    if (error) {
      console.error('Resend verification error:', error);
      
      if (error.message.includes('Email not found')) {
        return {
          error: 'No account found with this email address.',
        };
      }

      if (error.message.includes('already confirmed')) {
        return {
          error: 'This email is already verified. Please log in.',
        };
      }

      return {
        error: error.message || 'Something went wrong. Please try again.',
      };
    }

    return {
      success: true,
      message: 'Verification email resent successfully. Please check your inbox.',
    };

  } catch (error) {
    console.error('Resend verification error:', error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}