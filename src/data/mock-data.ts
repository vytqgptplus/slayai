import { TemplateCategory, TemplateStatus, type Template, type User } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'AI Creator',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    username: 'aicreator',
  },
  {
    id: '2',
    name: 'Style Master',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    username: 'stylemaster',
  },
  {
    id: '3',
    name: 'Pixel Artist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    username: 'pixelartist',
  },
  {
    id: '4',
    name: 'Dream Weaver',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    username: 'dreamweaver',
  },
  {
    id: '5',
    name: 'Neon Vision',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    username: 'neonvision',
  },
];

// Mock Templates
export const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Cyberpunk Avatar',
    description: 'Futuristic neon-lit portrait with cyber enhancements',
    prompt: 'Transform into a cyberpunk warrior with neon lights, chrome accents, and holographic elements',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop',
    category: TemplateCategory.CYBERPUNK,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[0],
    likes: 12500,
    uses: 45000,
    isTrending: true,
    tags: ['cyberpunk', 'neon', 'futuristic', 'portrait'],
    createdAt: new Date('2024-01-15'),
    approvedAt: new Date('2024-01-16'),
  },
  {
    id: '2',
    name: 'Anime Portrait',
    description: 'Beautiful anime-style illustration',
    prompt: 'Convert to stunning anime style with big expressive eyes and soft colors',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
    category: TemplateCategory.ANIME,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[1],
    likes: 8900,
    uses: 32000,
    isTrending: true,
    tags: ['anime', 'manga', 'illustration', 'portrait'],
    createdAt: new Date('2024-01-14'),
    approvedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Vintage Film',
    description: 'Classic 35mm film aesthetic with grain and warm tones',
    prompt: 'Transform with vintage film grain, warm color grading, and nostalgic mood',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
    category: TemplateCategory.VINTAGE,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[2],
    likes: 5600,
    uses: 18000,
    isTrending: false,
    tags: ['vintage', 'film', 'retro', 'nostalgic'],
    createdAt: new Date('2024-01-13'),
    approvedAt: new Date('2024-01-14'),
  },
  {
    id: '4',
    name: 'Fantasy Warrior',
    description: 'Epic fantasy character with armor and magical effects',
    prompt: 'Become a mighty fantasy warrior with enchanted armor and magical aura',
    imageUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop',
    category: TemplateCategory.FANTASY,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[3],
    likes: 15000,
    uses: 52000,
    isTrending: true,
    tags: ['fantasy', 'warrior', 'magic', 'epic'],
    createdAt: new Date('2024-01-12'),
    approvedAt: new Date('2024-01-13'),
  },
  {
    id: '5',
    name: 'Minimal Portrait',
    description: 'Clean, minimal, modern portrait style',
    prompt: 'Simplify to clean lines and solid colors for a modern minimalist look',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
    category: TemplateCategory.MINIMAL,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[4],
    likes: 4200,
    uses: 12000,
    isTrending: false,
    tags: ['minimal', 'clean', 'modern', 'simple'],
    createdAt: new Date('2024-01-11'),
    approvedAt: new Date('2024-01-12'),
  },
  {
    id: '6',
    name: 'Neon Dreams',
    description: 'Vibrant neon lights with dreamy atmosphere',
    prompt: 'Add vibrant neon lights with dreamy, ethereal atmosphere and reflections',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop',
    category: TemplateCategory.CYBERPUNK,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[0],
    likes: 9800,
    uses: 35000,
    isTrending: true,
    tags: ['neon', 'dreamy', 'lights', 'vibrant'],
    createdAt: new Date('2024-01-10'),
    approvedAt: new Date('2024-01-11'),
  },
  {
    id: '7',
    name: 'Gothic Portrait',
    description: 'Dark, dramatic gothic aesthetic',
    prompt: 'Transform with dark tones, dramatic lighting, and gothic elements',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
    category: TemplateCategory.FANTASY,
    status: TemplateStatus.PENDING,
    creator: mockUsers[1],
    likes: 0,
    uses: 0,
    isTrending: false,
    tags: ['gothic', 'dark', 'dramatic', 'moody'],
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '8',
    name: 'Cosmic Journey',
    description: 'Space-themed with stars and galaxies',
    prompt: 'Place yourself among the stars with cosmic elements and celestial effects',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    category: TemplateCategory.FANTASY,
    status: TemplateStatus.PENDING,
    creator: mockUsers[2],
    likes: 0,
    uses: 0,
    isTrending: false,
    tags: ['cosmic', 'space', 'stars', 'galaxy'],
    createdAt: new Date('2024-01-19'),
  },
  {
    id: '9',
    name: 'Portrait Pro',
    description: 'Professional studio portrait with perfect lighting',
    prompt: 'Create a professional studio portrait with perfect lighting and clean background',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
    category: TemplateCategory.PORTRAIT,
    status: TemplateStatus.PENDING,
    creator: mockUsers[3],
    likes: 0,
    uses: 0,
    isTrending: false,
    tags: ['portrait', 'professional', 'studio', 'lighting'],
    createdAt: new Date('2024-01-18'),
  },
  {
    id: '10',
    name: 'Oil Painting',
    description: 'Classical oil painting style',
    prompt: 'Transform into a classical oil painting with rich textures and colors',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
    category: TemplateCategory.VINTAGE,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[4],
    likes: 7800,
    uses: 25000,
    isTrending: true,
    tags: ['painting', 'classical', 'art', 'oil'],
    createdAt: new Date('2024-01-09'),
    approvedAt: new Date('2024-01-10'),
  },
  {
    id: '11',
    name: 'Y2K Style',
    description: 'Early 2000s aesthetic revival',
    prompt: 'Get that early 2000s vibe with butterfly clips, low-rise, and flip phones',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
    category: TemplateCategory.TRENDING,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[0],
    likes: 22000,
    uses: 78000,
    isTrending: true,
    tags: ['y2k', '2000s', 'retro', 'trending'],
    createdAt: new Date('2024-01-08'),
    approvedAt: new Date('2024-01-09'),
  },
  {
    id: '12',
    name: 'Kawaii Style',
    description: 'Cute Japanese kawaii aesthetic',
    prompt: 'Transform into adorable kawaii style with pastel colors and cute accessories',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
    category: TemplateCategory.ANIME,
    status: TemplateStatus.APPROVED,
    creator: mockUsers[1],
    likes: 18500,
    uses: 62000,
    isTrending: true,
    tags: ['kawaii', 'cute', 'japanese', 'pastel'],
    createdAt: new Date('2024-01-07'),
    approvedAt: new Date('2024-01-08'),
  },
];

// Get templates by category
export function getTemplatesByCategory(category: TemplateCategory): Template[] {
  if (category === TemplateCategory.ALL) {
    return mockTemplates.filter((t) => t.status === TemplateStatus.APPROVED);
  }
  if (category === TemplateCategory.TRENDING) {
    return mockTemplates.filter((t) => t.isTrending && t.status === TemplateStatus.APPROVED);
  }
  if (category === TemplateCategory.NEW) {
    return mockTemplates
      .filter((t) => t.status === TemplateStatus.APPROVED)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 6);
  }
  return mockTemplates.filter(
    (t) => t.category === category && t.status === TemplateStatus.APPROVED
  );
}

// Get pending templates for admin
export function getPendingTemplates(): Template[] {
  return mockTemplates.filter((t) => t.status === TemplateStatus.PENDING);
}

// Get template by ID
export function getTemplateById(id: string): Template | undefined {
  return mockTemplates.find((t) => t.id === id);
}

// Get related templates
export function getRelatedTemplates(templateId: string, limit = 4): Template[] {
  const template = getTemplateById(templateId);
  if (!template) return [];
  
  return mockTemplates
    .filter((t) => t.id !== templateId && t.category === template.category && t.status === TemplateStatus.APPROVED)
    .slice(0, limit);
}

// Category labels
export const categoryLabels: Record<TemplateCategory, string> = {
  [TemplateCategory.ALL]: 'All',
  [TemplateCategory.TRENDING]: 'Trending',
  [TemplateCategory.NEW]: 'New',
  [TemplateCategory.PORTRAIT]: 'Portrait',
  [TemplateCategory.LANDSCAPE]: 'Landscape',
  [TemplateCategory.ANIME]: 'Anime',
  [TemplateCategory.VINTAGE]: 'Vintage',
  [TemplateCategory.CYBERPUNK]: 'Cyberpunk',
  [TemplateCategory.FANTASY]: 'Fantasy',
  [TemplateCategory.MINIMAL]: 'Minimal',
};
