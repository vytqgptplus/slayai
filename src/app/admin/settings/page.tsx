'use client';

import { useState } from 'react';
import { Input, Button } from '@/components/ui';
import { Save, Moon, Sun, Bell, Shield, Palette } from 'lucide-react';

export default function AdminSettingsPage() {
  const [appName, setAppName] = useState('StyleAI');
  const [supportEmail, setSupportEmail] = useState('support@styleai.app');
  const [maxFileSize, setMaxFileSize] = useState('10');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Settings</h1>
        <p className="text-text-secondary mt-1">Configure your application</p>
      </div>

      {/* General Settings */}
      <div className="bg-background-secondary rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Palette className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-text">General</h2>
            <p className="text-sm text-text-muted">Basic application settings</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">App Name</label>
            <Input
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder="Enter app name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Support Email</label>
            <Input
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              placeholder="support@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Max File Size (MB)</label>
            <Input
              type="number"
              value={maxFileSize}
              onChange={(e) => setMaxFileSize(e.target.value)}
              placeholder="10"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-background-secondary rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-text">Notifications</h2>
            <p className="text-sm text-text-muted">Configure notification preferences</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Email notifications', description: 'Receive email when new templates are submitted' },
            { label: 'Push notifications', description: 'Get push notifications for important updates' },
            { label: 'Weekly digest', description: 'Receive weekly summary of platform activity' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-xl">
              <div>
                <p className="font-medium text-text">{item.label}</p>
                <p className="text-sm text-text-muted">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={index === 0} />
                <div className="w-11 h-6 bg-border rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-background-secondary rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-text">Security</h2>
            <p className="text-sm text-text-muted">Security and access settings</p>
          </div>
        </div>

        <div className="space-y-4">
          <Button variant="secondary" className="w-full justify-start">
            Change Password
          </Button>
          <Button variant="secondary" className="w-full justify-start">
            Two-Factor Authentication
          </Button>
          <Button variant="secondary" className="w-full justify-start text-error hover:bg-error/10">
            Delete Account
          </Button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button variant="primary">
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
