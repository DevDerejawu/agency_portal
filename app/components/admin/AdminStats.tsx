import { Package, CreditCard, CheckCircle, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/Card';

interface AdminStatsProps {
  totalOrders: number;
  pendingPayments: number;
  completedProjects: number;
  totalRevenue: number;
}

export function AdminStats({
  totalOrders,
  pendingPayments,
  completedProjects,
  totalRevenue,
}: AdminStatsProps) {
  const stats = [
    {
      label: 'Total Orders',
      value: totalOrders,
      icon: Package,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      label: 'Pending Payments',
      value: pendingPayments,
      icon: CreditCard,
      color: 'bg-yellow-500/10 text-yellow-600',
    },
    {
      label: 'Completed Projects',
      value: completedProjects,
      icon: CheckCircle,
      color: 'bg-green-500/10 text-green-600',
    },
    {
      label: 'Total Revenue',
      value: `ETB ${totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-500/10 text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className={`rounded-lg ${stat.color} p-2.5`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}