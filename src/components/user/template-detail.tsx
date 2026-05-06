'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { X, Heart, Share2, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Template } from '@/types';
import { formatNumber, formatDate } from '@/lib/utils';

interface TemplateDetailProps {
  template: Template;
  onClose: () => void;
  onUse: () => void;
  onLike: () => void;
}

export function TemplateDetail({ template, onClose, onUse, onLike }: TemplateDetailProps) {
  const [showFullPrompt, setShowFullPrompt] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike();
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: template.name,
        text: `Check out this ${template.name} style on StyleAI!`,
        url: window.location.origin + `/template/${template.id}`,
      });
    } catch {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.origin + `/template/${template.id}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Preview */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface">
        <Image
          src={template.imageUrl}
          alt={template.name}
          fill
          className="object-cover"
        />
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
        
        {/* Trending badge */}
        {template.isTrending && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-primary to-secondary rounded-full">
            <span className="text-xs font-semibold text-white">Trending</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-text">{template.name}</h2>
          <p className="text-sm text-text-secondary mt-1">{template.description}</p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-secondary">{formatNumber(template.likes)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-text-muted">Used</span>
            <span className="text-sm text-text-secondary">{formatNumber(template.uses)} times</span>
          </div>
          <span className="text-xs text-text-muted">{formatDate(template.createdAt)}</span>
        </div>

        {/* Prompt */}
        <div className="bg-surface rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">AI Prompt</span>
            <button
              onClick={() => setShowFullPrompt(!showFullPrompt)}
              className="text-text-muted hover:text-text transition-colors"
            >
              {showFullPrompt ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
          <p className={`text-sm text-text-secondary ${!showFullPrompt && 'line-clamp-2'}`}>
            {template.prompt}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-surface rounded-full text-xs text-text-secondary"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Creator */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-3">
            <Image
              src={template.creator.avatar}
              alt={template.creator.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <p className="text-sm font-medium text-text">{template.creator.name}</p>
              <p className="text-xs text-text-muted">@{template.creator.username}</p>
            </div>
          </div>
          <Button variant="secondary" size="sm">
            Follow
          </Button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button
          variant="ghost"
          size="md"
          onClick={handleLike}
          className={`${isLiked ? 'text-error' : 'text-text-secondary'}`}
        >
          <Heart className={`w-5 h-5 mr-2 ${isLiked && 'fill-current'}`} />
          {formatNumber(template.likes + (isLiked ? 1 : 0))}
        </Button>
        <Button variant="ghost" size="md" onClick={handleShare}>
          <Share2 className="w-5 h-5 mr-2" />
          Share
        </Button>
        <Button variant="primary" size="md" onClick={onUse} className="flex-1">
          Use This Template
        </Button>
      </div>
    </div>
  );
}
