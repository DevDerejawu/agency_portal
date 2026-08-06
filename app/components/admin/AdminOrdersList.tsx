'use client';

import { useState } from 'react';
import { Eye, Edit, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/Card';
import { Badge } from '@/app/components/ui/Badge';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

interface Order {
  id: string;
  tier_name: string;
  tier_price: number;
  payment_status: string;
  project_status: string;
  paid_30_proof_url: string | null;
  paid_70_proof_url: string | null;
  paid_30_verified: boolean;
  paid_70_verified: boolean;
  requirements: string | null;
  user_email: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

interface AdminOrdersListProps {
  orders: Order[];
  onUpdateStatus: (order: Order) => void;
  onViewProofs: (order: Order) => void;
  onOrderUpdated: (order: Order) => void;
}

const paymentStatusColors = {
  pending: 'bg-yellow-500/10 text-yellow-600',
  paid_30: 'bg-blue-500/10 text-blue-600',
  paid_30_verified: 'bg-indigo-500/10 text-indigo-600',
  paid_70: 'bg-purple-500/10 text-purple-600',
  paid_70_verified: 'bg-indigo-500/10 text-indigo-600',
  completed: 'bg-green-500/10 text-green-600',
  refunded: 'bg-red-500/10 text-red-600',
};

const projectStatusColors = {
  pending: 'bg-yellow-500/10 text-yellow-600',
  in_progress: 'bg-blue-500/10 text-blue-600',
  review: 'bg-purple-500/10 text-purple-600',
  completed: 'bg-green-500/10 text-green-600',
  cancelled: 'bg-red-500/10 text-red-600',
};

export function AdminOrdersList({
  orders,
  onUpdateStatus,
  onViewProofs,
}: AdminOrdersListProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (orders.length === 0) {
    return (
      <Card className="border-border">
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No orders found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const isExpanded = expandedOrderId === order.id;

        return (
          <Card key={order.id} className="border-border overflow-hidden">
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold truncate">
                      {order.tier_name}
                    </h3>
                    <Badge variant="outline" className="text-xs shrink-0">
                      #{order.id.slice(0, 8)}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span>{order.user_email}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{formatDate(order.created_at)}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>ETB {order.tier_price.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn(
                      'px-3 py-1 text-xs font-medium',
                      paymentStatusColors[order.payment_status as keyof typeof paymentStatusColors] || 'bg-gray-500/10 text-gray-600'
                    )}
                  >
                    {order.payment_status.replace('_', ' ').toUpperCase()}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      'px-3 py-1 text-xs font-medium',
                      projectStatusColors[order.project_status as keyof typeof projectStatusColors] || 'bg-gray-500/10 text-gray-600'
                    )}
                  >
                    {order.project_status.replace('_', ' ').toUpperCase()}
                  </Badge>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewProofs(order)}
                      className="gap-1"
                    >
                      <Eye className="h-4 w-4" />
                      Proofs
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onUpdateStatus(order)}
                      className="gap-1"
                    >
                      <Edit className="h-4 w-4" />
                      Status
                    </Button>
                    <button
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  {order.phone && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Phone:</span>{' '}
                      <span className="font-medium">{order.phone}</span>
                    </div>
                  )}
                  {order.requirements && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Requirements
                      </p>
                      <div className="rounded-lg bg-muted/30 p-3 text-sm text-foreground/80 whitespace-pre-wrap">
                        {order.requirements}
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">30% Proof:</span>{' '}
                      {order.paid_30_proof_url ? (
                        <span className="text-green-600">✅ Uploaded</span>
                      ) : (
                        <span className="text-yellow-600">⏳ Pending</span>
                      )}
                      {order.paid_30_verified && (
                        <span className="text-green-600 ml-1">✅ Verified</span>
                      )}
                    </div>
                    <div>
                      <span className="text-muted-foreground">70% Proof:</span>{' '}
                      {order.paid_70_proof_url ? (
                        <span className="text-green-600">✅ Uploaded</span>
                      ) : (
                        <span className="text-yellow-600">⏳ Pending</span>
                      )}
                      {order.paid_70_verified && (
                        <span className="text-green-600 ml-1">✅ Verified</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}