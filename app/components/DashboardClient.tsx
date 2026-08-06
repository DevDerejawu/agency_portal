'use client';

import { useEffect, useState } from 'react';
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Upload,
  Eye,
  Calendar,
  ChevronDown,
  ChevronUp,
  Check,
} from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Card,  CardContent } from '@/app/components/ui/Card';
import { cn } from '@/app/lib/utils';
import { uploadPaymentProofAction } from '@/app/actions/upload-payment-proof';
import toast from 'react-hot-toast';


interface Order {
  id: string;
  tier_name: string;
  tier_price: number;
  payment_status: 'pending' | 'paid_30' | 'paid_30_verified' | 'paid_70' | 'paid_70_verified' | 'completed' | 'refunded';
  project_status: 'pending' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  paid_30_proof_url: string | null;
  paid_70_proof_url: string | null;
  paid_30_at: string | null;
  paid_70_at: string | null;
  paid_30_verified: boolean;
  paid_70_verified: boolean;
  requirements: string | null;
  user_email: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

interface DashboardClientProps {
  initialOrders: Order[];
  userEmail: string;
}

const paymentStatusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20', icon: Clock },
  paid_30: { label: '30% Under Review', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: Upload },
  paid_30_verified: { label: '30% Verified', color: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20', icon: Check },
  paid_70: { label: '70% Under Review', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20', icon: Upload },
  paid_70_verified: { label: '70% Verified', color: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20', icon: Check },
  completed: { label: 'Fully Paid', color: 'bg-green-500/10 text-green-600 border-green-500/20', icon: CheckCircle },
  refunded: { label: 'Refunded', color: 'bg-red-500/10 text-red-600 border-red-500/20', icon: XCircle },
};

const projectStatusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20', icon: Clock },
  in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: Package },
  review: { label: 'Ready for Review', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20', icon: Eye },
  completed: { label: 'Completed', color: 'bg-green-500/10 text-green-600 border-green-500/20', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/10 text-red-600 border-red-500/20', icon: XCircle },
};

export function DashboardClient({ initialOrders, userEmail }: DashboardClientProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [uploadingOrderId, setUploadingOrderId] = useState<string | null>(null);
  const [uploadingPaymentType, setUploadingPaymentType] = useState<'30' | '70' | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  

  useEffect(()=>{
    setExpandedOrderId(initialOrders.length > 0 ? initialOrders[0].id : null);
  },[])

  const handleUploadProof = async (orderId: string, file: File, paymentType: '30' | '70') => {
    setUploadingOrderId(orderId);
    setUploadingPaymentType(paymentType);
    setUploadError(null);
    setUploadSuccess(null);

    


    // Client-side validation
    const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
    if (file.size > MAX_FILE_SIZE) {
      setUploadError('File is too large. Maximum size is 2MB.');
      setUploadingOrderId(null);
      setUploadingPaymentType(null);
      return;
    }

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('File type not allowed. Please upload PNG, JPEG, or WebP.');
      setUploadingOrderId(null);
      setUploadingPaymentType(null);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('orderId', orderId);
      formData.append('file', file);
      formData.append('paymentType', paymentType);

      const result = await uploadPaymentProofAction(formData);

      if (result.error) {
        setUploadError(result.error);
        toast.error(result.error);
        setUploadingOrderId(null);
        setUploadingPaymentType(null);
        return;
      }

      setUploadSuccess(`${paymentType}% payment proof uploaded successfully!`);
      toast.success(`${paymentType}% payment proof uploaded successfully!`);
      
      // Update local state
      setOrders(prevOrders =>
        prevOrders.map(order => {
          if (order.id === orderId) {
            if (paymentType === '30') {
              return { 
                ...order, 
                paid_30_proof_url: result.proofUrl || null,
                payment_status: 'paid_30'
              };
            } else {
              return { 
                ...order, 
                paid_70_proof_url: result.proofUrl || null,
                payment_status: 'paid_70'
              };
            }
          }
          return order;
        })
      );

      setTimeout(() => setUploadSuccess(null), 3000);

    } catch (error) {
      setUploadError('Something went wrong. Please try again.');
    } finally {
      setTimeout(() => setUploadingOrderId(null), 3000);
      setUploadingPaymentType(null);
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getPaymentBreakdown = (price: number) => ({
    upfront: Math.round(price * 0.3),
    completion: Math.round(price * 0.7),
  });

  // Check if payment proof should be shown
  const canUpload30 = (order: Order) => {
    return ['pending', 'paid_30'].includes(order.payment_status) && !order.paid_30_proof_url;
  };

  const canUpload70 = (order: Order) => {
    return ['paid_30_verified', 'paid_70'].includes(order.payment_status) && !order.paid_70_proof_url;
  };

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-muted/30 p-6 mb-4">
          <Package className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-semibold mb-2">No Projects Yet</h2>
        <p className="text-muted-foreground max-w-sm">
          You haven't ordered any website packages yet. Browse our packages and launch your agency website today.
        </p>
        <Button variant="primary" className="mt-6" asChild>
          <a href="/#pricing">View Packages</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 p-2.5">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{orders.length}</p>
              <p className="text-xs text-muted-foreground">Total Projects</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-yellow-500/10 p-2.5">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {orders.filter(o => o.project_status === 'pending').length}
              </p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>

         <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-yellow-500/10 p-2.5">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {orders.filter(o => o.project_status === 'in_progress').length}
              </p>
              <p className="text-xs text-muted-foreground">In Progress</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-green-500/10 p-2.5">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {orders.filter(o => o.project_status === 'completed').length}
              </p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-green-500/10 p-2.5">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {orders.filter(o => o.payment_status === 'completed').length}
              </p>
              <p className="text-xs text-muted-foreground">Fully Paid</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => {
          const PaymentIcon = paymentStatusConfig[order.payment_status]?.icon || AlertCircle;
          const ProjectIcon = projectStatusConfig[order.project_status]?.icon || Package;
          const isExpanded = expandedOrderId === order.id;
          const breakdown = getPaymentBreakdown(order.tier_price);

          // Determine what payment proof to show
          const show30Upload = canUpload30(order);
          const show70Upload = canUpload70(order);
          const show30Proof = order.paid_30_proof_url && !show30Upload;
          const show70Proof = order.paid_70_proof_url && !show70Upload;

          return (
            <Card key={order.id} className="border-border overflow-hidden">
              <div className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row gap-4">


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
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(order.created_at)}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span>ETB {order.tier_price.toLocaleString()}</span>
                    </div>
                  </div>


                  <div className="flex items-center gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex gap-2 items-center flex-wrap">
                      <h3>Payment Status: </h3>
                       <Badge
                      variant="outline"
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1 text-xs font-medium',
                        paymentStatusConfig[order.payment_status]?.color
                      )}
                    >
                      <PaymentIcon className="h-3.5 w-3.5" />
                      {paymentStatusConfig[order.payment_status].label}
                    </Badge>
                    </div>
                     <div className="flex gap-2 items-center flex-wrap">
                      <h3>Project Status: </h3>
                       <Badge
                      variant="outline"
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1 text-xs font-medium',
                        projectStatusConfig[order.project_status].color
                      )}
                    >
                      <ProjectIcon className="h-3.5 w-3.5" />
                      {projectStatusConfig[order.project_status].label}
                    </Badge>
                    </div>
                    </div>
                   
                    <Button
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      variant='outline'
                      aria-label={isExpanded ? 'Collapse' : 'Expand'}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}{isExpanded? 'Collapse' : 'Expand'}
                    </Button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4">
                    {/* Contact Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Contact Information
                        </p>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="text-muted-foreground">Email:</span>{' '}
                            <span className="font-medium">{order.user_email}</span>
                          </p>
                          {order.phone && (
                            <p>
                              <span className="text-muted-foreground">Phone:</span>{' '}
                              <span className="font-medium">{order.phone}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Payment Breakdown */}
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Payment Breakdown
                        </p>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">30% Upfront:</span>
                            <span className="font-medium">ETB {breakdown.upfront.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">70% On Completion:</span>
                            <span className="font-medium">ETB {breakdown.completion.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between pt-1 border-t border-border">
                            <span className="text-muted-foreground">Total:</span>
                            <span className="font-semibold">ETB {order.tier_price.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Requirements */}
                    {order.requirements && (
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Project Requirements
                        </p>
                        <div className="rounded-lg bg-muted/30 p-3 text-sm text-foreground/80 whitespace-pre-wrap">
                          {order.requirements}
                        </div>
                      </div>
                    )}

                    {/* Payment Proof Section */}
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Payment Status
                      </p>
                      
                      <div className="space-y-3">
                        {/* 30% Payment */}
                        <div className="rounded-lg border border-border p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">30% Upfront</span>
                              <span className="text-xs text-muted-foreground">ETB {breakdown.upfront.toLocaleString()}</span>
                            </div>
                            {order.paid_30_verified? (
                              <Badge variant="outline" className="text-green-600 border-green-500/20 bg-green-500/10">
                                <Check className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            ) : order.paid_30_proof_url ? (
                              <Badge variant="outline" className="text-blue-600 border-blue-500/20 bg-blue-500/10">
                                <Upload className="h-3 w-3 mr-1" />
                                Under review
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-yellow-600 border-yellow-500/20 bg-yellow-500/10">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>

                         {show30Upload && (
  <div className="flex items-center justify-center">
    {uploadingOrderId !== order.id && uploadingPaymentType !== '30' && (
      <label className="flex-1 w-full cursor-pointer">
        <div className="flex items-center justify-center w-full rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 p-4">
          <div className="flex items-center gap-3 text-sm font-medium text-primary">
            <Upload className="h-5 w-5" />
            <span>Upload 30% Payment Proof</span>
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleUploadProof(order.id, file, '30');
              }
              e.target.value = '';
            }}
          />
        </div>
      </label>
    )}
    
    {uploadingOrderId === order.id && uploadingPaymentType === '30' && (
      <div className="flex flex-col items-center justify-center gap-3 py-6 w-full">
        <div className="relative">
          <div className="h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        </div>
        <span className="text-sm font-medium text-primary">Uploading...</span>
      </div>
    )}
  </div>
)}

                          {show30Proof && (
                            <div className="flex items-center gap-3">
                              <a
                                href={order.paid_30_proof_url!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline flex items-center gap-1"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                View Proof
                              </a>
                              {order.paid_30_verified && (
                                <span className="text-xs text-green-600 flex items-center gap-1">
                                  <Check className="h-3 w-3" />
                                  Verified
                                </span>
                              )}
                              {order.paid_30_at && (
                                <span className="text-xs text-muted-foreground">
                                  Submitted: {formatDate(order.paid_30_at)}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* 70% Payment */}
                        <div className="rounded-lg border border-border p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">70% On Completion</span>
                              <span className="text-xs text-muted-foreground">ETB {breakdown.completion.toLocaleString()}</span>
                            </div>
                            {order.paid_70_verified ? (
                              <Badge variant="outline" className="text-green-600 border-green-500/20 bg-green-500/10">
                                <Check className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            ) : order.paid_70_proof_url ? (
                              <Badge variant="outline" className="text-blue-600 border-blue-500/20 bg-blue-500/10">
                                <Upload className="h-3 w-3 mr-1" />
                                Under review
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-yellow-600 border-yellow-500/20 bg-yellow-500/10">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>

                         {show70Upload && (
  <div className="flex items-center justify-center">
    {uploadingOrderId !== order.id && uploadingPaymentType !== '70' && (
      <label className="flex-1 w-full cursor-pointer">
        <div className="flex items-center justify-center w-full rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 p-4">
          <div className="flex items-center gap-3 text-sm font-medium text-primary">
            <Upload className="h-5 w-5" />
            <span>Upload 70% Payment Proof</span>
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleUploadProof(order.id, file, '70');
              }
              e.target.value = '';
            }}
          />
        </div>
      </label>
    )}
    
    {uploadingOrderId === order.id && uploadingPaymentType === '70' && (
      <div className="flex flex-col items-center justify-center gap-3 py-6 w-full">
        <div className="relative">
          <div className="h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        </div>
        <span className="text-sm font-medium text-primary">Uploading...</span>
      </div>
    )}
  </div>
)}

                          {show70Proof && (
                            <div className="flex items-center gap-3">
                              <a
                                href={order.paid_70_proof_url!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline flex items-center gap-1"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                View Proof
                              </a>
                              {order.paid_70_verified && (
                                <span className="text-xs text-green-600 flex items-center gap-1">
                                  <Check className="h-3 w-3" />
                                  Verified
                                </span>
                              )}
                              {order.paid_70_at && (
                                <span className="text-xs text-muted-foreground">
                                  Submitted: {formatDate(order.paid_70_at)}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {uploadError &&(
                          <p className="text-sm text-destructive">{uploadError}</p>
                        )}
                        {uploadSuccess &&(
                          <p className="text-sm text-green-600">{uploadSuccess}</p>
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
    </div>
  );
}