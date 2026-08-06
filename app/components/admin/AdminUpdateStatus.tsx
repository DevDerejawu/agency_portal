'use client';

import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Select } from '@/app/components/ui/Select';
import { updateOrderStatusAction } from '@/app//actions/admin';
import { type Order } from './AdminClient';

interface AdminUpdateStatusProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
  onUpdated: (order: Order) => void;
}

const projectStatusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Ready for Review' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const paymentStatusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'paid_30', label: '30% Paid (Submitted)' },
  { value: 'paid_30_verified', label: '30% Verified' },
  { value: 'paid_70', label: '70% Paid (Submitted)' },
  { value: 'paid_70_verified', label: '70% Verified' },
  { value: 'completed', label: 'Fully Paid' },
  { value: 'refunded', label: 'Refunded' },
];

export function AdminUpdateStatus({ isOpen, onClose, order, onUpdated }: AdminUpdateStatusProps) {
  const [projectStatus, setProjectStatus] = useState(order.project_status);
  const [paymentStatus, setPaymentStatus] = useState(order.payment_status);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await updateOrderStatusAction({
        orderId: order.id,
        projectStatus,
        paymentStatus,
      });

      if (result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }

      onUpdated({
        ...order,
        project_status: projectStatus,
        payment_status: paymentStatus,
      });
      setIsSubmitting(false);
      onClose();

    } catch (error) {
      setError('Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl border border-border p-6 sm:p-8 max-w-md w-full mx-4 shadow-xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold">Update Status</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {order.tier_name} — #{order.id.slice(0, 8)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Select
            label="Project Status"
            options={projectStatusOptions}
            value={projectStatus}
            onChange={(e) => setProjectStatus(e.target.value)}
          />

          <Select
            label="Payment Status"
            options={paymentStatusOptions}
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
          />

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" fullWidth onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Status'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}