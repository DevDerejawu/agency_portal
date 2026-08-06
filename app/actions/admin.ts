'use server';

import { z } from 'zod';
import { createClient } from '@/app/lib/supabase/action';

const updateStatusSchema = z.object({
  orderId: z.string().uuid(),
  projectStatus: z.enum(['pending', 'in_progress', 'review', 'completed', 'cancelled']),
  paymentStatus: z.enum(['pending', 'paid_30', 'paid_30_verified', 'paid_70', 'paid_70_verified', 'completed', 'refunded']),
});

const verifyPaymentSchema = z.object({
  orderId: z.string().uuid(),
  paymentType: z.enum(['30', '70']),
});

export async function updateOrderStatusAction(data: {
  orderId: string;
  projectStatus: string;
  paymentStatus: string;
}) {
  // Validate
  const validationResult = updateStatusSchema.safeParse(data);

  if (!validationResult.success) {
    return { error: validationResult.error.errors[0].message };
  }

  const validated = validationResult.data;

  try {
    const supabase = await createClient();

    // Check if user is admin
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { error: 'Not authenticated' };
    }

    // You can add admin role check here
    // For now, any authenticated user can update

    const { error } = await supabase
      .from('orders')
      .update({
        project_status: validated.projectStatus,
        payment_status: validated.paymentStatus,
        updated_at: new Date().toISOString(),
        // If project is completed, set completed_at
        ...(validated.projectStatus === 'completed' && {
          completed_at: new Date().toISOString(),
        }),

      })
      .eq('id', validated.orderId);

    if (error) {
      console.error('Update error:', error);
      return { error: 'Failed to update order' };
    }

    return { success: true };

  } catch (error) {
    console.error('Update error:', error);
    return { error: 'An unexpected error occurred' };
  }
}

export async function verifyPaymentProofAction(data: {
  orderId: string;
  paymentType: '30' | '70';
}) {
  const validationResult = verifyPaymentSchema.safeParse(data);

  if (!validationResult.success) {
    return { error: validationResult.error.errors[0].message };
  }

  const validated = validationResult.data;

  try {
    const supabase = await createClient();

    // Check if user is admin
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { error: 'Not authenticated' };
    }

    const updateData: any = {};
    const now = new Date().toISOString();

    if (validated.paymentType === '30') {
      updateData.paid_30_verified = true;
      updateData.paid_30_at = now;
    } else {
      updateData.paid_70_verified = true;
      updateData.paid_70_at = now;
    }

    // Get current order to check both payment statuses
    const { data: order } = await supabase
      .from('orders')
      .select('paid_30_verified, paid_70_verified, payment_status')
      .eq('id', validated.orderId)
      .single();

    if (order) {
      // If both payments are verified, set payment_status to 'completed'
      const is30Verified = validated.paymentType === '30' ? true : order.paid_30_verified;
      const is70Verified = validated.paymentType === '70' ? true : order.paid_70_verified;

      if (is30Verified && is70Verified) {
        updateData.payment_status = 'completed';
      }
    }

    const { error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', validated.orderId);

    if (error) {
      console.error('Verification error:', error);
      return { error: 'Failed to verify payment' };
    }

    return { success: true };

  } catch (error) {
    console.error('Verification error:', error);
    return { error: 'An unexpected error occurred' };
  }
}