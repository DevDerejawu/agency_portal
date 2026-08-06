'use server';

import { z } from 'zod';
import { createClient } from '@/app/lib/supabase/action';

const orderSchema = z.object({
  tierName: z.string().min(1, 'Tier name is required'),
  tierPrice: z.number().positive('Price must be positive'),
  requirements: z.string().max(500, 'Requirements must be less than 500 characters').optional(),
  userEmail: z.string().email('Invalid email address'),
  userId: z.string().uuid('Invalid user ID'),
  phone: z
    .string()
    .regex(/^0[79]\d{8}$/, {
      message: "Phone number must start with 07 or 09 and contain 10 digits.",
    }),
});

export type OrderActionState = {
  success?: boolean;
  error?: string;
  orderId?: string;
};

export async function createOrderAction(data: {
  tierName: string;
  tierPrice: number;
  requirements: string;
  userEmail: string;
  userId: string;
  phone:string
}): Promise<OrderActionState> {
  // Validate
  const validationResult = orderSchema.safeParse(data);

  if (!validationResult.success) {
    const firstError = validationResult.error.errors[0];
    return {
      error: firstError.message,
    };
  }

  const validated = validationResult.data;

  try {
    const supabase = await createClient();

    // Verify the user exists and matches
    const { data: user, error: userError } = await supabase.auth.getUser();

    if (userError || !user.user) {
      return {
        error: 'User not authenticated.',
      };
    }

    if (user.user.id !== validated.userId) {
      return {
        error: 'User ID mismatch.',
      };
    }

    // Insert order
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        user_id: validated.userId,
        tier_name: validated.tierName,
        tier_price: validated.tierPrice,
        user_email: validated.userEmail,
        requirements: validated.requirements || '',
        payment_status: 'pending',
        project_status: 'pending',
        phone:data.phone
      })
      .select('id')
      .single();

    if (error) {
      console.error('Order creation error:', error);
      return {
        error: 'Failed to create order. Please try again.',
      };
    }

    return {
      success: true,
      orderId: order.id,
    };

  } catch (error) {
    console.error('Order creation error:', error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}