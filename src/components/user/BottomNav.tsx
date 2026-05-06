'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Compass, PlusSquare, Bell, User } from 'lucide-react'
import { Show } from '@clerk/react'

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/create', icon: PlusSquare, label: 'Create', authRequired: true },
  { href: '/notifications', icon: Bell, label: 'Alerts', authRequired: true },
  { href: '/profile', icon: User, label: 'Profile', authRequired: true },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          if (item.authRequired) {
            return (
              <Show key={item.href} when="signed-in">
                <Link
                  href={item.href}
                  className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'text-violet-400'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
                  <span className="text-[10px] mt-1 font-medium">{item.label}</span>
                </Link>
              </Show>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-violet-400'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[10px] mt-1 font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
