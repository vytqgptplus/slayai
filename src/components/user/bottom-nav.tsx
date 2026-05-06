'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Plus, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'discover', label: 'Discover', icon: Compass, path: '/discover' },
  { id: 'create', label: 'Create', icon: Plus, path: '/create', isCreate: true },
  { id: 'notifications', label: 'Alerts', icon: Bell, path: '/notifications' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-secondary/95 backdrop-blur-lg border-t border-border z-40 safe-area-bottom">
      <div className="flex items-center justify-around h-[72px]">
        {navItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
          const Icon = item.icon;

          if (item.isCreate) {
            return (
              <Link
                key={item.id}
                href={item.path}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/30 -mt-6 hover:scale-105 active:scale-95 transition-transform"
              >
                <Icon className="w-6 h-6 text-white" />
              </Link>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors',
                isActive ? 'text-primary' : 'text-text-muted hover:text-text'
              )}
            >
              <Icon className={cn('w-6 h-6', isActive && 'stroke-[2.5px]')} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
