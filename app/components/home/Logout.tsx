'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Loader2 } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { logoutAction } from '@/app/actions/logout';

export function LogoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await logoutAction();
      
      if (result?.error) {
        setError(result.error);
        setIsLoading(false);
        return;
      }

      router.push('/');
      
    } catch (error) {
      setError('Failed to log out. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
      {error && (
        <div className="absolute -top-8 left-0 right-0 text-center">
          <span className="text-xs text-destructive bg-destructive/10 px-2 py-0.5 rounded">
            {error}
          </span>
        </div>
      )}
      
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLogout}
        disabled={isLoading}
        className="gap-2 bg-destructive/10 text-destructive "
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Logging out...
          </>
        ) : (
          <>
            <LogOut className="h-4 w-4" />
            Log out
          </>
        )}
      </Button>
    </div>
  );
}