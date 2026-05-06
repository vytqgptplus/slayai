import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  className?: string;
}

export function StatsCard({ 
  title, 
  value, 
  change, 
  changeType = 'positive',
  icon: Icon,
  className 
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-success',
    negative: 'text-error',
    neutral: 'text-text-muted',
  };

  return (
    <div className={cn(
      'bg-background-secondary rounded-xl border border-border p-6',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-text-muted font-medium">{title}</p>
          <p className="text-3xl font-bold text-text">{value}</p>
          {change && (
            <p className={cn('text-xs font-medium', changeColors[changeType])}>
              {change}
            </p>
          )}
        </div>
        <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  );
}
