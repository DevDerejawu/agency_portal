'use server'
import { createClient } from "@/app/lib/supabase/action";

export async function resetPasswordAction(code:string) {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  return {data, error}
}