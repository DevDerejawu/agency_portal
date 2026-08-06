'use client';

import { useState } from 'react';
import { FaTelegram } from "react-icons/fa";
import { cn } from '@/app/lib/utils';

export function FloatingContactButton() {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    window.open('https://t.me/agencyportalsupport', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulsing ring animation with Telegram blue */}
      <div className="absolute inset-0 rounded-full animate-ping-slow opacity-30" style={{ backgroundColor: '#0088cc' }} />
      <div className="absolute inset-0 rounded-full animate-pulse-slow opacity-20" style={{ backgroundColor: '#0088cc' }} />
      
      {/* Main button - Telegram official color */}
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        className={cn(
          'relative flex items-center cursor-pointer gap-3 rounded-full text-white shadow-lg transition-all duration-300 ease-out',
          'hover:shadow-xl hover:scale-105',
          'focus:outline-none focus:ring-2 focus:ring-[#0088cc]/50 focus:ring-offset-2',
          isHovered ? 'px-5 py-3' : 'p-4'
        )}
        style={{ backgroundColor: '#0088cc' }}
        aria-label="Contact us on Telegram"
      >
        <FaTelegram className="h-6 w-6 shrink-0" />
        
        <span
          className={cn(
            'overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300',
            isHovered ? 'max-w-[120px] opacity-100' : 'max-w-0 opacity-0'
          )}
        >
          Contact us
        </span>
      </button>
    </div>
  );
}