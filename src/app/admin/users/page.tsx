'use client';

import Image from 'next/image';
import { StatsCard } from '@/components/admin';
import { Users, UserCheck, UserPlus, Activity } from 'lucide-react';
import { mockUsers } from '@/data/mock-data';

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Users</h1>
        <p className="text-text-secondary mt-1">Manage platform users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value="15,420"
          change="+234 this week"
          icon={Users}
        />
        <StatsCard
          title="Active Users"
          value="8,234"
          change="+12% this month"
          icon={Activity}
        />
        <StatsCard
          title="New Users"
          value="1,234"
          change="+89 today"
          icon={UserPlus}
        />
        <StatsCard
          title="Subscribers"
          value="2,456"
          change="+45 this week"
          icon={UserCheck}
        />
      </div>

      {/* Users List */}
      <div className="bg-background-secondary rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-text">Recent Users</h2>
        </div>
        <div className="divide-y divide-border">
          {mockUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 hover:bg-surface/50 transition-colors">
              <div className="flex items-center gap-4">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-medium text-text">{user.name}</p>
                  <p className="text-sm text-text-muted">@{user.username}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-surface rounded-full text-xs text-text-secondary">
                  Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
