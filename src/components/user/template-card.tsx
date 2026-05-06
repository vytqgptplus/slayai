'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, TrendingUp } from 'lucide-react';
import type { Template } from '@/types';
import { formatNumber } from '@/lib/utils';
import { useAppStore } from '@/store';

interface TemplateCardProps {
  template: Template;
  index?: number;
  onClick?: () => void;
}

export function TemplateCard({ template, index = 0, onClick }: TemplateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-background-secondary border border-border">
        {/* Template Image */}
        <Image
          src={template.imageUrl}
          alt={template.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, 33vw"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Trending Badge */}
        {template.isTrending && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-primary to-secondary rounded-full">
            <TrendingUp className="w-3 h-3 text-white" />
            <span className="text-xs font-semibold text-white">Trending</span>
          </div>
        )}
        
        {/* Info Overlay - Shows on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <h3 className="text-sm font-semibold text-white truncate">{template.name}</h3>
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-1">
              <Image
                src={template.creator.avatar}
                alt={template.creator.name}
                width={20}
                height={20}
                className="rounded-full"
              />
              <span className="text-xs text-white/70">{template.creator.name}</span>
            </div>
            <div className="flex items-center gap-1 text-white/70">
              <Heart className="w-3 h-3" />
              <span className="text-xs">{formatNumber(template.likes)}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile: Always show info */}
      <div className="mt-2 sm:hidden">
        <h3 className="text-sm font-medium text-text truncate">{template.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <Image
            src={template.creator.avatar}
            alt={template.creator.name}
            width={20}
            height={20}
            className="rounded-full"
          />
          <span className="text-xs text-text-muted">{formatNumber(template.uses)} uses</span>
        </div>
      </div>
    </motion.div>
  );
}
