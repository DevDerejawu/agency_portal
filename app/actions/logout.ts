'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/app/lib/supabase/action';

export async function logoutAction() {
  const supabase = await createClient();
  
  // Sign out from Supabase
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error('Logout error:', error);
    return { error: 'Failed to log out. Please try again.' };
  }

  // Redirect to home page
  redirect('/');
}