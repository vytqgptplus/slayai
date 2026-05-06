'use client';

import { Search, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui';

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            StyleAI
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-text-secondary">
            <Search className="w-5 h-5" />
          </Button>
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
              alt="Profile"
              width={36}
              height={36}
              className="rounded-full border-2 border-transparent hover:border-primary transition-colors cursor-pointer"
            />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-background" />
          </div>
        </div>
      </div>
    </header>
  );
}
