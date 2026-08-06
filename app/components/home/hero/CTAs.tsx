import Link from 'next/link';
import { Button } from '@/app/components/ui/Button';
import { Rocket, Play } from 'lucide-react';

export function HeroCTAs() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="primary" size="lg" asChild className="gap-2 flex items-center">
        <Rocket className="h-5 w-5" />
        <Link href="#pricing" className='flex items-center'>
          View Packages
        </Link>
      </Button>
      <Button variant="outline" size="lg" asChild className="gap-2 flex items-center">
        <Play className="h-5 w-5" />
        <Link href="#how-it-works">
          How It Works
        </Link>
      </Button>
    </div>
  );
}