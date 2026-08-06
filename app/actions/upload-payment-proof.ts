'use server'
import { createClient } from "@/app/lib/supabase/action";

// In uploadPaymentProofAction - add paymentType parameter
export async function uploadPaymentProofAction(formData: FormData) {
  const orderId = formData.get('orderId') as string;
  const file = formData.get('file') as File;
  const paymentType = formData.get('paymentType') as '30' | '70';

  if (!orderId || !file || !paymentType) {
    return { error: 'Missing required fields' };
  }

  try {
    const supabase = await createClient();

    // Verify user owns this order
    const { data: user } = await supabase.auth.getUser();
    if (!user?.user) {
      return { error: 'Not authenticated' };
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('user_id')
      .eq('id', orderId)
      .single();

    if (orderError || !order) {
      return { error: 'Order not found' };
    }

    if (order.user_id !== user.user.id) {
      return { error: 'Unauthorized' };
    }

    // Upload file
    const fileExt = file.name.split('.').pop();
    const fileName = `order_${orderId}/${paymentType}_${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('payment-proofs')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      
      if (uploadError.message.includes('exceeds file size limit')) {
        return { error: 'File is too large. Maximum size is 2MB.' };
      }
      
      if (uploadError.message.includes('mime type')) {
        return { error: 'File type not allowed. Please upload PNG, JPEG, or WebP.' };
      }

      return { error: uploadError.message };
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('payment-proofs')
      .getPublicUrl(fileName);

    const publicUrl = urlData.publicUrl;

    // Update order with appropriate proof URL
    const updateData: any = {};
    const now = new Date().toISOString();

    if (paymentType === '30') {
      updateData.paid_30_proof_url = publicUrl;
      updateData.paid_30_at = now;
      updateData.payment_status = 'paid_30';
    } else {
      updateData.paid_70_proof_url = publicUrl;
      updateData.paid_70_at = now;
      updateData.payment_status = 'paid_70';
    }

    const { error: updateError } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', orderId);

    if (updateError) {
      console.error('Update error:', updateError);
      return { error: 'Failed to update order' };
    }

    return {
      success: true,
      proofUrl: publicUrl,
    };

  } catch (error) {
    console.error('Upload payment proof error:', error);
    return { error: 'Something went wrong. Please try again.' };
  }
}