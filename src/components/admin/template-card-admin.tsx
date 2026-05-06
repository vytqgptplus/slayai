'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, X, Eye, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Template } from '@/types';
import { formatDate } from '@/lib/utils';

interface TemplateCardAdminProps {
  template: Template;
  index?: number;
  onView: (template: Template) => void;
  onApprove: (template: Template) => void;
  onReject: (template: Template) => void;
}

export function TemplateCardAdmin({ 
  template, 
  index = 0, 
  onView, 
  onApprove, 
  onReject 
}: TemplateCardAdminProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-background-secondary rounded-xl border border-border overflow-hidden"
    >
      <div className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div 
          className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
          onClick={() => onView(template)}
        >
          <Image
            src={template.imageUrl}
            alt={template.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
            <Eye className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-text truncate">{template.name}</h3>
              <p className="text-sm text-text-muted line-clamp-1 mt-1">{template.description}</p>
            </div>
            <span className="px-2 py-1 rounded-full bg-warning/20 text-warning text-xs font-medium flex-shrink-0">
              Pending
            </span>
          </div>

          {/* Prompt preview */}
          <p className="text-xs text-text-secondary mt-2 line-clamp-2 bg-surface rounded-lg p-2">
            {template.prompt}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 mt-3 text-xs text-text-muted">
            <div className="flex items-center gap-1.5">
              <User className="w-3 h-3" />
              {template.creator.name}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              {formatDate(template.createdAt)}
            </div>
            <span className="px-2 py-0.5 bg-surface rounded-full capitalize">
              {template.category}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex border-t border-border">
        <button
          onClick={() => onView(template)}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-text-secondary hover:bg-surface transition-colors"
        >
          <Eye className="w-4 h-4" />
          Preview
        </button>
        <button
          onClick={() => onReject(template)}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-error hover:bg-error/10 transition-colors border-l border-border"
        >
          <X className="w-4 h-4" />
          Reject
        </button>
        <button
          onClick={() => onApprove(template)}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-success hover:bg-success/10 transition-colors border-l border-border"
        >
          <Check className="w-4 h-4" />
          Approve
        </button>
      </div>
    </motion.div>
  );
}
