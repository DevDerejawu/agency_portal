'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Textarea } from '@/app/components/ui/Textarea';
import { createOrderAction } from '@/app/actions/orders'; 

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  tierName: string;
  tierPrice: number;
  userEmail?: string;
  userId?: string;
  isLoggedIn: boolean;
}

export function OrderModal({
  isOpen,
  onClose,
  tierName,
  tierPrice,
  userEmail,
  userId,
  isLoggedIn,
}: OrderModalProps) {
  const router = useRouter();
  const [requirements, setRequirements] = useState('');
  const [email, setEmail] = useState(userEmail || '');
  const [phone, setPhone] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    

    const isValidPhone = /^(09|07)\d{8}$/.test(phone);
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    

    if(!isValidEmail){
      setEmailError('Please enter a valid email address.');
    }
    if(!isValidPhone){
      setPhoneError('Please enter a valid phone number, starts with "09/07".');
    }
    if(!isValidEmail || !isValidPhone){
      return;
    }

    setIsSubmitting(true);
    setError(null);

  

    try {
      const result = await createOrderAction({
        tierName,
        tierPrice,
        requirements,
        userEmail: email,
        userId: userId!,
        phone
      });

      if (result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }

      setSuccess(true);
      setIsSubmitting(false);

      // Close modal after success and redirect to dashboard
      setTimeout(() => {
        onClose();
        router.push('/dashboard?order=success');
      }, 3500);

    } catch (error) {
      setError('Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Not logged in - Show login prompt
  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-card rounded-xl border border-border p-6 sm:p-8 max-w-md w-full mx-4 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-bold">Login Required</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col items-center text-center py-6">
            <div className="rounded-full bg-yellow-500/10 p-3 mb-4">
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Please Login to Continue</h3>
            <p className="text-sm text-muted-foreground mb-6">
              You need to be logged in to place an order and manage your project.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button variant="outline" fullWidth onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" fullWidth asChild>
                <a href="/login">Login / Sign Up</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Success state
  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-card rounded-xl border border-border p-6 sm:p-8 max-w-md w-full mx-4 shadow-xl text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-green-500/20 p-3">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">Order Placed Successfully!</h3>
          <p className="text-sm text-muted-foreground">
            Your order has been recorded. You'll be redirected to the dashboard.
          </p>
        </div>
      </div>
    );
  }

  // Logged in - Show order form
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl border border-border p-6 sm:p-8 max-w-lg w-full mx-4 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold">Place Your Order</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {tierName} — ETB {tierPrice.toLocaleString()} one-time
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email (pre-filled, read-only) */}
          <div>
            <Input
              type="email"
              label='Contact Email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="bg-muted/50"
              error={emailError? emailError : undefined}
            />
            <p className="text-xs text-muted-foreground mt-1">
              We'll use this email to communicate about your project.
            </p>
          </div>

          {/* Tier Info (read-only) */}
          <div className="grid grid-cols-2 gap-4">
              <Input
                value={tierName}
                label = 'Package'
                disabled
                className="bg-muted/50 cursor-not-allowed"
              />
          

              <Input
                value={`ETB ${tierPrice.toLocaleString()}`}
                label = 'Price'
                disabled
                className="bg-muted/50 cursor-not-allowed"
              />

              
          
          </div>

          <Input 
                type="number"
                required
                label='Phone Number'
                placeholder='0923456787'
                onChange={(e)=>setPhone(e.target.value)}
                error={phoneError? phoneError : undefined}
              />

          {/* Payment Info */}
          <div className="rounded-lg bg-muted/30 p-4 text-sm">
            <p className="font-medium text-foreground mb-1">Payment Terms</p>
            <p className="text-muted-foreground">
              30% upfront (ETB {(tierPrice * 0.3).toLocaleString()}) — 70% on completion (ETB {(tierPrice * 0.7).toLocaleString()})
            </p>
            <p className="text-muted-foreground mt-1">
              After placing your order, you'll be able to upload a bank transfer screenshot as payment proof.
            </p>
          </div>

          {/* Requirements */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Project Requirements <span className="text-muted-foreground">(optional)</span>
            </label>
            <Textarea
              placeholder="Tell us about your project, any specific design preferences, content you have ready, etc."
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Max 500 characters
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="button" variant="outline" fullWidth onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}