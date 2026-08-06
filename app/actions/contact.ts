'use server';

import { z } from 'zod';
import { createClient } from '@/app/lib/supabase/action';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  userId: z.string().uuid().nullable(),
});

export async function sendContactMessageAction(data: {
  fullName: string;
  email: string;
  message: string;
  userId: string | null;
}) {
  // Validate
  const validationResult = contactSchema.safeParse(data);

  if (!validationResult.success) {
    const firstError = validationResult.error.errors[0];
    return { error: firstError.message };
  }

  const validated = validationResult.data;

  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from('global_message')
      .insert({
        full_name: validated.fullName,
        email: validated.email,
        message: validated.message,
        user_id: validated.userId,
        status: 'new',
      });

    if (error) {
      console.error('Message error:', error);
      return { error: 'Failed to send message. Please try again.' };
    }

    return { success: true };

  } catch (error) {
    console.error('Message error:', error);
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}