'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Download, Share2, RotateCcw, ChevronLeft } from 'lucide-react';
import { Button, Spinner } from '@/components/ui';
import type { Template } from '@/types';

interface GeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: Template | null;
  uploadedImage: string | null;
}

export function GeneratorModal({ isOpen, onClose, template, uploadedImage }: GeneratorModalProps) {
  const [step, setStep] = useState<'processing' | 'result'>('processing');
  const [progress, setProgress] = useState(0);
  const [resultImage, setResultImage] = useState<string | null>(null);

  // Simulate AI generation
  const generateImage = async () => {
    setStep('processing');
    setProgress(0);
    
    // Simulate progress
    for (let i = 0; i <= 100; i += 5) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      setProgress(i);
    }
    
    // Use template image as "generated" result (in real app, this would be the AI result)
    setResultImage(template?.imageUrl || null);
    setStep('result');
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `styleai-${template?.name || 'result'}.jpg`;
      link.click();
    }
  };

  const handleShare = async () => {
    if (resultImage) {
      try {
        const response = await fetch(resultImage);
        const blob = await response.blob();
        const file = new File([blob], 'styleai-result.jpg', { type: 'image/jpeg' });
        
        await navigator.share({
          title: 'My StyleAI Creation',
          text: `Check out my ${template?.name} style!`,
          files: [file],
        });
      } catch {
        // Fallback
        alert('Share functionality would open native share dialog');
      }
    }
  };

  const handleReset = () => {
    setStep('processing');
    setProgress(0);
    setResultImage(null);
  };

  if (!isOpen || !template) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/95 z-50 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {step === 'result' ? (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-text-secondary hover:text-text transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              <span className="text-sm font-medium">Create Another</span>
            </button>
          ) : (
            <div className="text-sm text-text-muted">
              Step 2 of 2
            </div>
          )}
          <button
            onClick={onClose}
            className="w-10 h-10 bg-surface rounded-full flex items-center justify-center hover:bg-surface-light transition-colors"
          >
            <span className="text-lg">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          {step === 'processing' && (
            <div className="text-center space-y-8 w-full max-w-sm">
              {/* Preview comparison */}
              <div className="flex items-center justify-center gap-4">
                <div className="relative w-32 h-32 rounded-xl overflow-hidden">
                  <Image
                    src={uploadedImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop'}
                    alt="Original"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute bottom-1 left-1 px-2 py-0.5 bg-black/70 rounded text-xs text-white">
                    Original
                  </span>
                </div>
                <div className="text-2xl text-text-muted">→</div>
                <div className="relative w-32 h-32 rounded-xl overflow-hidden bg-surface animate-pulse">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Spinner size="md" />
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Generating...</span>
                  <span className="text-primary font-medium">{progress}%</span>
                </div>
                <div className="h-2 bg-surface rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <p className="text-xs text-text-muted text-center">
                  Applying {template.name} style to your photo
                </p>
              </div>

              {/* Auto-generate when opened */}
              {!resultImage && (
                <button
                  onClick={generateImage}
                  className="hidden"
                  ref={(el) => {
                    if (el) setTimeout(() => el.click(), 500);
                  }}
                >
                  Start Generation
                </button>
              )}
            </div>
          )}

          {step === 'result' && resultImage && (
            <div className="text-center space-y-6 w-full">
              {/* Result */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative max-w-sm mx-auto aspect-[3/4] rounded-2xl overflow-hidden"
              >
                <Image
                  src={resultImage}
                  alt="Generated"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1.5 bg-success rounded-full">
                  <Check className="w-4 h-4 text-white" />
                  <span className="text-xs font-semibold text-white">Generated</span>
                </div>
              </motion.div>

              {/* Success message */}
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-text">Perfect!</h3>
                <p className="text-sm text-text-secondary">
                  Your photo has been styled with {template.name}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-center">
                <Button variant="secondary" onClick={handleShare}>
                  <Share2 className="w-5 h-5 mr-2" />
                  Share
                </Button>
                <Button variant="primary" onClick={handleDownload}>
                  <Download className="w-5 h-5 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Generate button for manual trigger */}
        {step === 'processing' && (
          <div className="p-4 border-t border-border">
            <Button
              variant="primary"
              onClick={generateImage}
              disabled={!uploadedImage}
              className="w-full"
            >
              Generate Image
            </Button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
