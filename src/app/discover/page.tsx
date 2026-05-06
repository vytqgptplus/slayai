'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Clock, Flame } from 'lucide-react';
import { Input, Button } from '@/components/ui';
import { TemplateCard } from '@/components/user';
import { mockTemplates } from '@/data/mock-data';

const trendingSearches = [
  'Anime portrait',
  'Cyberpunk',
  'Vintage film',
  'Y2K style',
  'Fantasy warrior',
];

const recentSearches = [
  'Minimal style',
  'Portrait Pro',
  'Neon dreams',
];

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'trending' | 'recent'>('trending');

  const trendingTemplates = mockTemplates
    .filter(t => t.isTrending)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-text mb-4">Discover</h1>
          <Input
            placeholder="Search styles, templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5" />}
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Trending Searches */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-text">Trending Searches</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((search) => (
              <button
                key={search}
                onClick={() => setSearchQuery(search)}
                className="px-4 py-2 bg-surface rounded-full text-sm text-text-secondary hover:bg-surface-light hover:text-text transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('trending')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'trending'
                ? 'bg-gradient-to-r from-primary to-secondary text-white'
                : 'bg-surface text-text-secondary'
            }`}
          >
            <Flame className="w-4 h-4" />
            Trending
          </button>
          <button
            onClick={() => setActiveTab('recent')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'recent'
                ? 'bg-gradient-to-r from-primary to-secondary text-white'
                : 'bg-surface text-text-secondary'
            }`}
          >
            <Clock className="w-4 h-4" />
            Recent
          </button>
        </div>

        {/* Templates */}
        <section className="space-y-3">
          <h2 className="font-semibold text-text">
            {activeTab === 'trending' ? 'Trending Styles' : 'Recent Styles'}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {trendingTemplates.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-semibold text-text">Recent Searches</h2>
            <div className="space-y-2">
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => setSearchQuery(search)}
                  className="w-full flex items-center gap-3 p-3 bg-surface rounded-xl text-left hover:bg-surface-light transition-colors"
                >
                  <Clock className="w-4 h-4 text-text-muted" />
                  <span className="text-text-secondary">{search}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
