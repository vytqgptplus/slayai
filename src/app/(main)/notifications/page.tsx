'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Sparkles, TrendingUp, MessageCircle, Award } from 'lucide-react'
import { ProtectedRoute } from '@/components/user/ProtectedRoute'

const notifications = [
  {
    id: '1',
    type: 'like',
    icon: Heart,
    color: 'text-red-400',
    title: 'Your template got 1,234 likes',
    description: 'Cyberpunk Avatar is trending!',
    time: '2 hours ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    type: 'trending',
    icon: TrendingUp,
    color: 'text-emerald-400',
    title: 'Template featured!',
    description: 'Your "Anime Portrait" is now trending',
    time: '5 hours ago',
    avatar: null,
  },
  {
    id: '3',
    type: 'new',
    icon: Sparkles,
    color: 'text-violet-400',
    title: 'New style available',
    description: 'Check out the new Y2K style!',
    time: '1 day ago',
    avatar: null,
  },
  {
    id: '4',
    type: 'comment',
    icon: MessageCircle,
    color: 'text-pink-400',
    title: 'New comment',
    description: 'Someone said: "This looks amazing!"',
    time: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: '5',
    type: 'award',
    icon: Award,
    color: 'text-amber-400',
    title: 'Top Creator Award!',
    description: 'You are in the top 10% of creators',
    time: '1 week ago',
    avatar: null,
  },
]

export default function NotificationsPage() {
  return (
    <ProtectedRoute>
      <NotificationsContent />
    </ProtectedRoute>
  )
}

function NotificationsContent() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-zinc-800">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-white">Notifications</h1>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-4 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center ${notification.color}`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-white">{notification.title}</p>
                <p className="text-sm text-zinc-400 mt-0.5">{notification.description}</p>
                <p className="text-xs text-zinc-500 mt-1">{notification.time}</p>
              </div>

              {/* Avatar */}
              {notification.avatar && (
                <Image
                  src={notification.avatar}
                  alt=""
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
