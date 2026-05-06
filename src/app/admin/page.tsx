'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image, Users, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { StatsCard } from '@/components/admin';
import { TemplateCardAdmin, TemplateDetailAdmin } from '@/components/admin';
import { toast } from '@/components/ui';
import { getPendingTemplates, mockTemplates } from '@/data/mock-data';
import type { Template, AdminStats } from '@/types';

export default function AdminDashboardPage() {
  const [pendingTemplates, setPendingTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const stats: AdminStats = {
    totalTemplates: mockTemplates.length,
    pendingTemplates: getPendingTemplates().length,
    approvedToday: 12,
    totalUsers: 15420,
  };

  useEffect(() => {
    setPendingTemplates(getPendingTemplates());
  }, []);

  const handleViewTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setIsDetailOpen(true);
  };

  const handleApproveTemplate = (template: Template) => {
    setPendingTemplates((prev) => prev.filter((t) => t.id !== template.id));
    toast.success(`"${template.name}" has been approved!`);
    setIsDetailOpen(false);
  };

  const handleRejectTemplate = (template: Template) => {
    setPendingTemplates((prev) => prev.filter((t) => t.id !== template.id));
    toast.error(`"${template.name}" has been rejected`);
    setIsDetailOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Dashboard</h1>
        <p className="text-text-secondary mt-1">Welcome back! Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Templates"
          value={stats.totalTemplates}
          change="+8 this week"
          icon={Image}
        />
        <StatsCard
          title="Pending Review"
          value={stats.pendingTemplates}
          change="Needs attention"
          changeType={stats.pendingTemplates > 0 ? 'negative' : 'positive'}
          icon={Clock}
        />
        <StatsCard
          title="Approved Today"
          value={stats.approvedToday}
          change="+15% vs yesterday"
          icon={CheckCircle}
        />
        <StatsCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change="+234 this week"
          icon={Users}
        />
      </div>

      {/* Pending Templates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-text">Pending Templates</h2>
            <p className="text-sm text-text-muted mt-0.5">
              {pendingTemplates.length} template{pendingTemplates.length !== 1 && 's'} waiting for review
            </p>
          </div>
          {stats.pendingTemplates > 0 && (
            <div className="px-3 py-1 bg-warning/20 text-warning rounded-full text-sm font-medium">
              {stats.pendingTemplates} pending
            </div>
          )}
        </div>

        {pendingTemplates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 bg-background-secondary rounded-xl border border-border"
          >
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-text">All caught up!</h3>
            <p className="text-text-muted mt-1">No templates waiting for review</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {pendingTemplates.map((template, index) => (
              <TemplateCardAdmin
                key={template.id}
                template={template}
                index={index}
                onView={handleViewTemplate}
                onApprove={handleApproveTemplate}
                onReject={handleRejectTemplate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Template Detail Modal */}
      <TemplateDetailAdmin
        template={selectedTemplate}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onApprove={() => selectedTemplate && handleApproveTemplate(selectedTemplate)}
        onReject={() => selectedTemplate && handleRejectTemplate(selectedTemplate)}
      />
    </div>
  );
}
