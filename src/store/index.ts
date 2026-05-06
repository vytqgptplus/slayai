import { create } from 'zustand';
import { TemplateCategory, type Template, type TemplateFilters } from '@/types';

interface AppState {
  // Template filters
  filters: TemplateFilters;
  setFilters: (filters: Partial<TemplateFilters>) => void;
  
  // Selected template for generator
  selectedTemplate: Template | null;
  setSelectedTemplate: (template: Template | null) => void;
  
  // Upload state
  uploadedImage: string | null;
  setUploadedImage: (image: string | null) => void;
  
  // Generation state
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
  generatedImage: string | null;
  setGeneratedImage: (image: string | null) => void;
  
  // Modal states
  isGeneratorOpen: boolean;
  openGenerator: () => void;
  closeGenerator: () => void;
  
  // Admin pending count
  pendingCount: number;
  setPendingCount: (count: number) => void;
  
  // Reset
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  filters: {
    category: TemplateCategory.ALL,
    sortBy: 'trending',
  },
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  
  selectedTemplate: null,
  setSelectedTemplate: (template) => set({ selectedTemplate: template }),
  
  uploadedImage: null,
  setUploadedImage: (image) => set({ uploadedImage: image }),
  
  isGenerating: false,
  setIsGenerating: (generating) => set({ isGenerating: generating }),
  generatedImage: null,
  setGeneratedImage: (image) => set({ generatedImage: image }),
  
  isGeneratorOpen: false,
  openGenerator: () => set({ isGeneratorOpen: true }),
  closeGenerator: () => set({ isGeneratorOpen: false }),
  
  pendingCount: 0,
  setPendingCount: (count) => set({ pendingCount: count }),
  
  reset: () =>
    set({
      selectedTemplate: null,
      uploadedImage: null,
      isGenerating: false,
      generatedImage: null,
      isGeneratorOpen: false,
    }),
}));
