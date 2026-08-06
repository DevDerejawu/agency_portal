import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/app/lib/supabase/action';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') || '/dashboard';

  // If no code, redirect to login with error
  if (!code) {
    return NextResponse.redirect(
      new URL('/login?error=verification_failed', requestUrl.origin)
    );
  }

  try {
    const supabase = await createClient();
    
    // Exchange the code for a session
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    // If exchange fails, redirect to login with error
    if (error) {
      console.error('Auth callback error:', error.message);
      return NextResponse.redirect(
        new URL('/login?error=verification_failed', requestUrl.origin)
      );
    }

    // Check if user is now authenticated
    if (!data?.user) {
      return NextResponse.redirect(
        new URL('/login?error=verification_failed', requestUrl.origin)
      );
    }

    // Check if email is confirmed
    if (!data.user.confirmed_at) {
      return NextResponse.redirect(
        new URL('/login?error=email_not_confirmed', requestUrl.origin)
      );
    }

    // Success! Redirect to dashboard with success message
    return NextResponse.redirect(
      new URL(`${next}?verified=true`, requestUrl.origin)
    );

  } catch (error) {
    // Handle unexpected errors
    console.error('Auth callback error:', error);
    return NextResponse.redirect(
      new URL('/login?error=verification_failed', requestUrl.origin)
    );
  }
}