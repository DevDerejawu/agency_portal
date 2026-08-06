import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/app/lib/supabase/server';
import { AdminClient } from '@/app/components/admin/AdminClient';
import { AdminStats } from '@/app/components/admin/AdminStats';

export const metadata: Metadata = {
  title: 'Admin Dashboard - AgencyPortal',
  description: 'Manage orders, payments, and projects',
};

export default async function AdminPage() {
  const supabase = await createClient();
  
  // Get user
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect('/login');
  }

  //Check if user is admin
  if (user.user_metadata.role !== 'admin') {
    redirect('/dashboard');
  }

  // Get all orders with user info
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (ordersError) {
    console.error('Error fetching orders:', ordersError);
  }

  // Get stats
  const totalOrders = orders?.length || 0;
  const pendingPayments = orders?.filter(o => o.payment_status === 'pending' || o.payment_status === 'paid_30' || o.payment_status === 'paid_70').length || 0;
  const completedProjects = orders?.filter(o => o.project_status === 'completed').length || 0;
  const totalRevenue = orders?.filter(o => o.payment_status === 'completed' || o.payment_status === 'paid_70_verified').reduce((sum, o) => sum + o.tier_price, 0) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage orders, payments, and project statuses
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {user.email}
            </span>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
              {user.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Stats */}
        <AdminStats
          totalOrders={totalOrders}
          pendingPayments={pendingPayments}
          completedProjects={completedProjects}
          totalRevenue={totalRevenue}
        />

        {/* Orders List */}
        <AdminClient initialOrders={orders || []} />
      </div>
    </div>
  );
}