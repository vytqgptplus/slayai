'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Settings, LogOut, Heart, Download, Sparkles, ChevronRight } from 'lucide-react'
import { useUser, UserButton, SignOutButton } from '@clerk/react'
import { Button } from '@/components/ui'
import { TemplateCard } from '@/components/user'
import { mockTemplates } from '@/data/mock-data'

const userStats = [
  { label: 'Templates', value: '12' },
  { label: 'Likes', value: '45.2K' },
  { label: 'Downloads', value: '23.8K' },
]

const menuItems = [
  { icon: Heart, label: 'Liked Styles', path: '#' },
  { icon: Download, label: 'My Downloads', path: '#' },
  { icon: Sparkles, label: 'My Creations', path: '#' },
]

export default function ProfilePage() {
  const { user, isLoaded } = useUser()
  const userTemplates = mockTemplates.slice(0, 4)

  const displayName = user?.fullName || user?.firstName || 'User'
  const displayEmail = user?.primaryEmailAddress?.emailAddress || ''
  const avatarUrl = user?.imageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop'
  const username = user?.username || displayEmail.split('@')[0] || 'user'

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="relative">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-violet-600/30 to-pink-600/30" />
        
        {/* Profile Info */}
        <div className="px-4 pb-4">
          <div className="relative -mt-16 mb-4 flex items-end gap-4">
            {isLoaded ? (
              user?.hasImage ? (
                <Image
                  src={avatarUrl}
                  alt="Profile"
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-background object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-background bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-4xl font-bold text-white">
                  {displayName[0].toUpperCase()}
                </div>
              )
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-background bg-zinc-800 animate-pulse" />
            )}
            <div className="pb-2">
              <UserButton />
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">{displayName}</h1>
              <p className="text-zinc-400">@{username}</p>
              {displayEmail && (
                <p className="text-sm text-zinc-500 mt-1">{displayEmail}</p>
              )}
            </div>
            <Button variant="secondary" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>

          {/* Bio */}
          <p className="text-sm text-zinc-300 mt-3">
            Creative designer & AI enthusiast. Making beautiful styles every day.
          </p>

          {/* Stats */}
          <div className="flex gap-6 mt-4">
            {userStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 space-y-3 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="w-full flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-zinc-400" />
                </div>
                <span className="font-medium text-white">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-500" />
            </button>
          )
        })}
      </div>

      {/* My Templates */}
      <div className="mt-8">
        <div className="px-4 flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">My Templates</h2>
          <Button variant="ghost" size="sm">See All</Button>
        </div>
        <div className="grid grid-cols-2 gap-3 px-4">
          {userTemplates.map((template, index) => (
            <TemplateCard
              key={template.id}
              template={template}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Sign Out */}
      <div className="px-4 mt-8">
        <SignOutButton redirectUrl="/">
          <Button variant="ghost" className="w-full text-red-400 hover:bg-red-400/10">
            <LogOut className="w-5 h-5 mr-2" />
            Sign Out
          </Button>
        </SignOutButton>
      </div>
    </div>
  )
}
