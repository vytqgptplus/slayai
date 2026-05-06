export enum TemplateStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum TemplateCategory {
  ALL = 'all',
  TRENDING = 'trending',
  NEW = 'new',
  PORTRAIT = 'portrait',
  LANDSCAPE = 'landscape',
  ANIME = 'anime',
  VINTAGE = 'vintage',
  CYBERPUNK = 'cyberpunk',
  FANTASY = 'fantasy',
  MINIMAL = 'minimal',
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  username: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  prompt: string;
  imageUrl: string;
  category: TemplateCategory;
  status: TemplateStatus;
  creator: User;
  likes: number;
  uses: number;
  isTrending: boolean;
  tags: string[];
  createdAt: Date;
  approvedAt?: Date;
  approvedBy?: string;
  rejectedAt?: Date;
  rejectedBy?: string;
  rejectionReason?: string;
}

export interface TemplateFilters {
  category: TemplateCategory;
  sortBy: 'trending' | 'newest' | 'popular';
}

export interface GenerationRequest {
  templateId: string;
  userImageUrl: string;
  prompt: string;
}

export interface GenerationResult {
  id: string;
  originalImage: string;
  generatedImage: string;
  template: Template;
  createdAt: Date;
}

export interface AdminStats {
  totalTemplates: number;
  pendingTemplates: number;
  approvedToday: number;
  totalUsers: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  isActive?: boolean;
}

export interface BottomNavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  isActive?: boolean;
  isCreate?: boolean;
}
