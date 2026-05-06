'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, XCircle, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui';
import { TemplateCardAdmin, TemplateDetailAdmin } from '@/components/admin';
import { toast } from '@/components/ui';
import { mockTemplates } from '@/data/mock-data';
import { TemplateStatus, type Template } from '@/types';

const statusTabs = [
  { id: 'all', label: 'All', icon: null, count: mockTemplates.length },
  { id: TemplateStatus.PENDING, label: 'Pending', icon: Clock, count: mockTemplates.filter(t => t.status === TemplateStatus.PENDING).length },
  { id: TemplateStatus.APPROVED, label: 'Approved', icon: CheckCircle, count: mockTemplates.filter(t => t.status === TemplateStatus.APPROVED).length },
  { id: TemplateStatus.REJECTED, label: 'Rejected', icon: XCircle, count: mockTemplates.filter(t => t.status === TemplateStatus.REJECTED).length },
];

export default function AdminTemplatesPage() {
  const [selectedStatus, setSelectedStatus] = useState<TemplateStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredTemplates = mockTemplates.filter((template) => {
    const matchesStatus = selectedStatus === 'all' || template.status === selectedStatus;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleViewTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setIsDetailOpen(true);
  };

  const handleApproveTemplate = (template: Template) => {
    toast.success(`"${template.name}" has been approved!`);
    setIsDetailOpen(false);
  };

  const handleRejectTemplate = (template: Template) => {
    toast.error(`"${template.name}" has been rejected`);
    setIsDetailOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Templates</h1>
        <p className="text-text-secondary mt-1">Manage all style templates</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5" />}
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {statusTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedStatus(tab.id as TemplateStatus | 'all')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedStatus === tab.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-background-secondary text-text-secondary hover:bg-surface'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                selectedStatus === tab.id ? 'bg-white/20' : 'bg-surface'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Templates Grid */}
      <div className="space-y-4">
        {filteredTemplates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 bg-background-secondary rounded-xl border border-border"
          >
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-text">No templates found</h3>
            <p className="text-text-muted mt-1">Try adjusting your search or filters</p>
          </motion.div>
        ) : (
          filteredTemplates.map((template, index) => (
            <TemplateCardAdmin
              key={template.id}
              template={template}
              index={index}
              onView={handleViewTemplate}
              onApprove={handleApproveTemplate}
              onReject={handleRejectTemplate}
            />
          ))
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
