'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CategoryPillProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  index?: number;
}

export function CategoryPill({ label, isActive, onClick, index = 0 }: CategoryPillProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200',
        isActive
          ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25'
          : 'bg-surface text-text-secondary hover:bg-surface-light hover:text-text'
      )}
    >
      {label}
    </motion.button>
  );
}
