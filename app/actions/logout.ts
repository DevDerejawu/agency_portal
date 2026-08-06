'use server';

import { createClient } from '@/app/lib/supabase/action';

export async function logoutAction() {
  const supabase = await createClient();
  
  // Sign out from Supabase
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error('Logout error:', error);
    return { error: 'Failed to log out. Please try again.' };
  }

  return {
    message: "You have loggedout successfully.",
  }

}