import { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Home } from 'lucide-react';
import { createClient } from '@/app/lib/supabase/server';
import { DashboardClient } from '@/app/components/DashboardClient';
import { Button } from '@/app/components/ui/Button';

export const metadata: Metadata = {
  title: 'Dashboard - AgencyPortal',
  description: 'Manage your agency website projects',
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error: sessionError } = await supabase.auth.getUser();

  if (sessionError || !user) {
    redirect('/login');
  }


  // Get user's orders
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (ordersError) {
    console.error('Error fetching orders:', ordersError);
  }

  // Get user initials for avatar
  const userInitials = user.email?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
          {/* Left: Home + Title */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="gap-2">
              <Link href="/">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>
            <div className="h-6 w-px bg-border hidden sm:block" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                My <span className="gradient-text">Projects</span>
              </h1>
            </div>
          </div>

          {/* Right: User Profile */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user.email}
            </span>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                {userInitials}
              </div>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-muted-foreground mb-8 -mt-4 text-sm">
          Manage your agency website projects and track their progress
        </p>

        {/* Content */}
        <DashboardClient initialOrders={orders || []} userEmail={user.email || ''} />
      </div>
    </div>
  );
}