'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Camera, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';

interface UploadZoneProps {
  onUpload: (imageUrl: string) => void;
  onClose: () => void;
}

export function UploadZone({ onUpload, onClose }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = async (file: File) => {
    setIsUploading(true);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setPreview(imageUrl);
    };
    reader.readAsDataURL(file);

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsUploading(false);
  };

  const handleConfirm = () => {
    if (preview) {
      onUpload(preview);
      onClose();
    }
  };

  return (
    <div className="space-y-4">
      {!preview ? (
        <motion.div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200',
            isDragging
              ? 'border-primary bg-primary/10'
              : 'border-border hover:border-primary/50 hover:bg-surface'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          
          <motion.div
            animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={cn(
              'w-16 h-16 rounded-full bg-surface flex items-center justify-center',
              isDragging && 'bg-primary/20'
            )}>
              <Upload className={cn(
                'w-8 h-8',
                isDragging ? 'text-primary' : 'text-text-muted'
              )} />
            </div>
            
            <div>
              <p className="text-text font-medium">
                {isDragging ? 'Drop your image here!' : 'Drag & drop your photo'}
              </p>
              <p className="text-sm text-text-muted mt-1">
                or click to browse
              </p>
            </div>
            
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface text-text-secondary text-xs">
                <ImageIcon className="w-4 h-4" />
                Gallery
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface text-text-secondary text-xs">
                <Camera className="w-4 h-4" />
                Camera
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full aspect-square object-cover rounded-2xl"
          />
          <button
            onClick={() => setPreview(null)}
            className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
          {isUploading && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          )}
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button 
          variant="primary" 
          onClick={handleConfirm}
          disabled={!preview || isUploading}
          className="flex-1"
        >
          Use Photo
        </Button>
      </div>
    </div>
  );
}
