'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header, BottomNav, TemplateCard, CategoryPill } from '@/components/user';
import { TemplateDetail, UploadZone, GeneratorModal } from '@/components/user';
import { ToastContainer } from '@/components/ui';
import { TemplateCardSkeleton } from '@/components/ui';
import { useAppStore } from '@/store';
import { mockTemplates, getTemplatesByCategory, categoryLabels } from '@/data/mock-data';
import { TemplateCategory, type Template } from '@/types';

export default function UserFeedPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [detailTemplate, setDetailTemplate] = useState<Template | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  
  const { 
    filters, 
    setFilters, 
    selectedTemplate,
    setSelectedTemplate,
    uploadedImage,
    setUploadedImage,
    isGeneratorOpen,
    openGenerator,
    closeGenerator,
    reset,
  } = useAppStore();

  const categories = Object.values(TemplateCategory);
  const templates = filters.category === TemplateCategory.ALL 
    ? mockTemplates.filter(t => t.status === 'approved')
    : getTemplatesByCategory(filters.category);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleTemplateClick = (template: Template) => {
    setDetailTemplate(template);
    setIsDetailOpen(true);
  };

  const handleUseTemplate = () => {
    if (detailTemplate) {
      setSelectedTemplate(detailTemplate);
    }
    setIsDetailOpen(false);
    setIsUploadOpen(true);
  };

  const handleUploadComplete = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setIsUploadOpen(false);
    openGenerator();
  };

  const handleGeneratorClose = () => {
    closeGenerator();
    reset();
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      {/* Categories */}
      <div className="sticky top-16 z-20 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            {categories.map((category, index) => (
              <CategoryPill
                key={category}
                label={categoryLabels[category]}
                isActive={filters.category === category}
                onClick={() => setFilters({ category })}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Template Grid */}
      <main className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <TemplateCardSkeleton key={i} />
            ))
          ) : (
            templates.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                index={index}
                onClick={() => handleTemplateClick(template)}
              />
            ))
          )}
        </div>
      </main>

      {/* Template Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && detailTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50"
            onClick={() => setIsDetailOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto bg-background-secondary rounded-t-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <TemplateDetail
                template={detailTemplate}
                onClose={() => setIsDetailOpen(false)}
                onUse={handleUseTemplate}
                onLike={() => {}}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsUploadOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-background-secondary rounded-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-text mb-4">Upload Your Photo</h2>
              <UploadZone
                onUpload={handleUploadComplete}
                onClose={() => setIsUploadOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generator Modal */}
      <GeneratorModal
        isOpen={isGeneratorOpen}
        onClose={handleGeneratorClose}
        template={selectedTemplate || detailTemplate}
        uploadedImage={uploadedImage}
      />

      <BottomNav />
      <ToastContainer />
    </div>
  );
}
