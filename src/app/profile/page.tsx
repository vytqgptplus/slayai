'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Settings, LogOut, Heart, Download, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { TemplateCard } from '@/components/user';
import { mockTemplates } from '@/data/mock-data';

const userStats = [
  { label: 'Templates', value: '12' },
  { label: 'Likes', value: '45.2K' },
  { label: 'Downloads', value: '23.8K' },
];

const menuItems = [
  { icon: Heart, label: 'Liked Styles', path: '#' },
  { icon: Download, label: 'My Downloads', path: '#' },
  { icon: Sparkles, label: 'My Creations', path: '#' },
];

export default function ProfilePage() {
  const userTemplates = mockTemplates.slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="relative">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-primary/30 to-secondary/30" />
        
        {/* Profile Info */}
        <div className="px-4 pb-4">
          <div className="relative -mt-16 mb-4">
            <Image
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop"
              alt="Profile"
              width={128}
              height={128}
              className="rounded-full border-4 border-background"
            />
            <div className="absolute bottom-2 right-2 w-6 h-6 bg-success rounded-full border-2 border-background" />
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text">Alex Designer</h1>
              <p className="text-text-muted">@alexdesigner</p>
            </div>
            <Button variant="secondary" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>

          {/* Bio */}
          <p className="text-sm text-text-secondary mt-3">
            Creative designer & AI enthusiast. Making beautiful styles every day.
          </p>

          {/* Stats */}
          <div className="flex gap-6 mt-4">
            {userStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-text">{stat.value}</p>
                <p className="text-xs text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 space-y-3 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="w-full flex items-center justify-between p-4 bg-background-secondary rounded-xl border border-border hover:border-border-light transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center">
                  <Icon className="w-5 h-5 text-text-secondary" />
                </div>
                <span className="font-medium text-text">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-text-muted" />
            </button>
          );
        })}
      </div>

      {/* My Templates */}
      <div className="mt-8">
        <div className="px-4 flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">My Templates</h2>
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

      {/* Logout */}
      <div className="px-4 mt-8">
        <Button variant="ghost" className="w-full text-error hover:bg-error/10">
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
