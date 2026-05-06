'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { X, Check, Clock, User, Tag, FileText } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Template } from '@/types';
import { formatDate } from '@/lib/utils';

interface TemplateDetailAdminProps {
  template: Template | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
}

export function TemplateDetailAdmin({ 
  template, 
  isOpen, 
  onClose, 
  onApprove, 
  onReject 
}: TemplateDetailAdminProps) {
  const [showRejectConfirm, setShowRejectConfirm] = useState(false);

  if (!isOpen || !template) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-background-secondary rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-background-secondary z-10 flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold text-text">{template.name}</h2>
            <p className="text-sm text-text-muted">Template Review</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-surface rounded-full flex items-center justify-center hover:bg-surface-light transition-colors"
          >
            <X className="w-5 h-5 text-text" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Preview */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-surface">
            <Image
              src={template.imageUrl}
              alt={template.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-medium text-text-muted mb-2">Description</h3>
            <p className="text-text">{template.description}</p>
          </div>

          {/* Prompt */}
          <div className="bg-surface rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-medium text-text">AI Prompt</h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              {template.prompt}
            </p>
          </div>

          {/* Tags */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-text-muted" />
              <h3 className="text-sm font-medium text-text-muted">Tags</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-surface rounded-full text-sm text-text-secondary"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Creator */}
          <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
            <div className="flex items-center gap-3">
              <Image
                src={template.creator.avatar}
                alt={template.creator.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-medium text-text">{template.creator.name}</p>
                <p className="text-sm text-text-muted">@{template.creator.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{formatDate(template.createdAt)}</span>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Status</p>
              <p className="font-medium text-warning capitalize">{template.status}</p>
            </div>
            <div>
              <p className="text-sm text-text-muted">Category</p>
              <p className="font-medium text-text capitalize">{template.category}</p>
            </div>
          </div>

          {/* Reject reason input */}
          {showRejectConfirm && (
            <div className="bg-error/10 border border-error/30 rounded-xl p-4 space-y-3">
              <h4 className="text-sm font-medium text-error">Reject Reason</h4>
              <textarea
                className="w-full bg-background-secondary border border-border rounded-lg p-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-error resize-none"
                rows={3}
                placeholder="Enter reason for rejection..."
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="sticky bottom-0 bg-background-secondary border-t border-border p-4 flex gap-3">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => setShowRejectConfirm(!showRejectConfirm)}
            className="flex-1 text-error hover:bg-error/10"
          >
            Reject
          </Button>
          <Button
            variant="primary"
            onClick={onApprove}
            className="flex-1"
          >
            <Check className="w-5 h-5 mr-2" />
            Approve
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
