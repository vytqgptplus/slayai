# AI Photo Template App - Design Specification

## Overview

Một app web dạng mobile-first cho phép users lướt, khám phá và tạo ảnh AI với các template/style trending. App mang phong cách Gen-Z, trendy, với animations mượt mà và trải nghiệm tương tự TikTok/Instagram.

## Design System

### Color Palette

```json
{
  "colors": {
    "primary": "#8B5CF6",
    "primaryHover": "#7C3AED",
    "primaryLight": "#EDE9FE",
    "secondary": "#EC4899",
    "secondaryHover": "#DB2777",
    
    "background": "#09090B",
    "backgroundSecondary": "#18181B",
    "surface": "#27272A",
    "surfaceLight": "#3F3F46",
    
    "text": "#FAFAFA",
    "textSecondary": "#A1A1AA",
    "textMuted": "#71717A",
    
    "border": "#3F3F46",
    "borderLight": "#52525B",
    
    "success": "#22C55E",
    "warning": "#F59E0B",
    "error": "#EF4444",
    
    "gradient": {
      "primary": "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)",
      "secondary": "linear-gradient(135deg, #F472B6 0%, #C084FC 100%)",
      "dark": "linear-gradient(180deg, #18181B 0%, #09090B 100%)"
    }
  }
}
```

### Typography

- **Display**: Inter (700, -0.02em tracking)
- **Body**: Inter (400-500)
- **Monospace**: JetBrains Mono (for codes)

### Spacing Scale

- Base: 4px
- Tokens: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### Border Radius

- sm: 6px
- md: 8px
- lg: 12px
- xl: 16px
- 2xl: 24px
- full: 9999px

## Pages

### 1. User Feed (`/`)

**Layout**: Full-screen vertical scroll, mobile-first

**Components**:
- **Header**: 
  - Logo + App name
  - Search icon
  - Profile avatar
  
- **Category Tabs**: 
  - Horizontal scrollable pills
  - Categories: All, Trending, New, Portrait, Landscape, Anime, Vintage, Cyberpunk, Fantasy, Minimal
  
- **Template Grid**: 
  - 2-column masonry layout
  - Template cards với:
    - Preview image (aspect-ratio preserved)
    - Style name
    - Creator badge
    - Like count
    - Trending badge (optional)
    
- **Bottom Navigation**:
  - Home (active)
  - Discover
  - Create (+)
  - Notifications
  - Profile

### 2. Template Detail (`/template/[id]`)

**Layout**: Full-screen modal/page

**Components**:
- **Preview Section**:
  - Large template preview
  - Style name + description
  - Prompt preview (collapsible)
  - Tags/Categories
  
- **Creator Info**:
  - Avatar + Name
  - Follow button
  
- **Action Buttons**:
  - "Use This Template" (primary CTA)
  - Like
  - Share
  - Save
  
- **Related Templates**:
  - Horizontal scroll of similar styles

### 3. Generator Modal (`/create`)

**Layout**: Full-screen overlay

**Components**:
- **Header**:
  - Close button
  - Step indicator (1/2: Upload → 2/2: Generate)
  
- **Step 1 - Upload**:
  - Drag & drop zone
  - Camera capture option
  - Gallery picker
  - Preview of uploaded image
  
- **Step 2 - Generate**:
  - Template preview
  - Original vs Preview toggle
  - "Generate" button
  - Progress indicator
  - "Download" button (after generation)
  - "Share" button

### 4. Admin Dashboard (`/admin`)

**Layout**: Dashboard with sidebar

**Components**:
- **Sidebar**:
  - Logo
  - Dashboard
  - Templates (pending/approved/rejected)
  - Users
  - Settings
  
- **Main Content**:
  - Stats cards (total templates, pending, approved today, users)
  - Pending templates queue
  - Each template card with:
    - Preview
    - Prompt
    - Creator info
    - Approve/Reject buttons
    - Preview full size

### 5. Admin Template Detail (`/admin/template/[id]`)

**Components**:
- Full template preview
- Prompt details
- Creator info
- History (approved/rejected by whom, when)
- Approve/Reject buttons
- Edit prompt option

## Components Library

### Buttons

1. **ButtonPrimary**: Gradient background, white text
2. **ButtonSecondary**: Border only, transparent bg
3. **ButtonGhost**: No border, hover bg
4. **ButtonIcon**: Circular icon button
5. **ButtonFloating**: FAB for create action

### Cards

1. **TemplateCard**: Template preview with overlay info
2. **CategoryPill**: Selectable category tab
3. **UserCard**: Avatar + name for admin
4. **StatsCard**: Dashboard stat display

### Modals

1. **UploadModal**: Image upload interface
2. **GeneratorModal**: Generation progress + result
3. **ConfirmModal**: Approve/Reject confirmation

### Navigation

1. **BottomNav**: Mobile bottom navigation
2. **Sidebar**: Admin sidebar navigation
3. **Header**: App header with search

### Feedback

1. **LoadingSpinner**: Animated loading
2. **ProgressBar**: Generation progress
3. **Toast**: Notification toasts
4. **EmptyState**: No data placeholders

## Animations

- Page transitions: Fade + slide (300ms)
- Card hover: Scale 1.02 + shadow
- Button press: Scale 0.98
- Modal open: Slide up + fade
- Skeleton loading: Shimmer effect
- Pull to refresh: Spring animation

## Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **State**: Zustand (for client state)
- **Forms**: React Hook Form + Zod

## File Structure

```
src/
├── app/
│   ├── (user)/
│   │   ├── page.tsx (Feed)
│   │   ├── template/[id]/page.tsx
│   │   └── create/page.tsx
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx (Dashboard)
│   │   └── template/[id]/page.tsx
│   └── layout.tsx
├── components/
│   ├── ui/ (base components)
│   ├── user/ (user-facing components)
│   └── admin/ (admin components)
├── config/
│   ├── design.json (design tokens)
│   └── ui-config.json (component configs)
├── hooks/
├── lib/
├── store/
├── types/
└── data/ (mock data)
```
