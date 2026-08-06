'use client';

import { useState } from 'react';
import { X, Eye, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { verifyPaymentProofAction } from '@/app/actions/admin';

interface Order {
  id: string;
  tier_name: string;
  tier_price: number;
  paid_30_proof_url: string | null;
  paid_70_proof_url: string | null;
  paid_30_verified: boolean;
  paid_70_verified: boolean;
  payment_status: string;
  user_email: string;
}

interface AdminPaymentProofsProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export function AdminPaymentProofs({ isOpen, onClose, order }: AdminPaymentProofsProps) {
  const [verifying, setVerifying] = useState<'30' | '70' | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleVerify = async (type: '30' | '70') => {
    setVerifying(type);
    setError(null);

    try {
      const result = await verifyPaymentProofAction({
        orderId: order.id,
        paymentType: type,
      });

      if (result.error) {
        setError(result.error);
        setVerifying(null);
        return;
      }

      // Refresh the page to show updated status
      window.location.reload();

    } catch (error) {
      setError('Failed to verify. Please try again.');
      setVerifying(null);
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl border border-border p-6 sm:p-8 max-w-lg w-full mx-4 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold">Payment Proofs</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {order.tier_name} — ETB {order.tier_price.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">{order.user_email}</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 p-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* 30% Payment Proof */}
        <div className="rounded-lg border border-border p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-medium">30% Upfront Payment</span>
              {order.paid_30_verified ? (
                <Badge variant="outline" className="text-green-600 border-green-500/20 bg-green-500/10">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              ) : order.paid_30_proof_url ? (
                <Badge variant="outline" className="text-blue-600 border-blue-500/20 bg-blue-500/10">
                  Pending Verification
                </Badge>
              ) : (
                <Badge variant="outline" className="text-yellow-600 border-yellow-500/20 bg-yellow-500/10">
                  Not Submitted
                </Badge>
              )}
            </div>
          </div>

          {order.paid_30_proof_url ? (
            <div className="space-y-3">
              <a
                href={order.paid_30_proof_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <Eye className="h-4 w-4" />
                View Proof
              </a>
              {!order.paid_30_verified && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleVerify('30')}
                  disabled={verifying === '30'}
                  className="gap-2"
                >
                  {verifying === '30' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Verify 30% Payment
                    </>
                  )}
                </Button>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No proof uploaded yet</p>
          )}
        </div>

        {/* 70% Payment Proof */}
        <div className="rounded-lg border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-medium">70% Completion Payment</span>
              {order.paid_70_verified ? (
                <Badge variant="outline" className="text-green-600 border-green-500/20 bg-green-500/10">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              ) : order.paid_70_proof_url ? (
                <Badge variant="outline" className="text-blue-600 border-blue-500/20 bg-blue-500/10">
                  Pending Verification
                </Badge>
              ) : (
                <Badge variant="outline" className="text-yellow-600 border-yellow-500/20 bg-yellow-500/10">
                  Not Submitted
                </Badge>
              )}
            </div>
          </div>

          {order.paid_70_proof_url ? (
            <div className="space-y-3">
              <a
                href={order.paid_70_proof_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <Eye className="h-4 w-4" />
                View Proof
              </a>
              {!order.paid_70_verified && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleVerify('70')}
                  disabled={verifying === '70'}
                  className="gap-2"
                >
                  {verifying === '70' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Verify 70% Payment
                    </>
                  )}
                </Button>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No proof uploaded yet</p>
          )}
        </div>
      </div>
    </div>
  );
}