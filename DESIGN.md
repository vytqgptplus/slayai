---
version: 1.0.0
name: StyleAI
description: AI Photo Template App - Gen-Z mobile-first experience with dark theme, gradients, and smooth animations

colors:
  primary: "#8B5CF6"
  primaryHover: "#7C3AED"
  primaryLight: "#EDE9FE"
  secondary: "#EC4899"
  secondaryHover: "#DB2777"
  
  background: "#09090B"
  backgroundSecondary: "#18181B"
  surface: "#27272A"
  surfaceLight: "#3F3F46"
  
  text: "#FAFAFA"
  textSecondary: "#A1A1AA"
  textMuted: "#71717A"
  
  border: "#3F3F46"
  borderLight: "#52525B"
  
  success: "#22C55E"
  warning: "#F59E0B"
  error: "#EF4444"

typography:
  display-xl:
    fontFamily: "Inter, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  display-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  display-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.01em
  display-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  title-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  title-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
  title-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Inter, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px

components:
  button-primary:
    background: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 12px 24px
    height: 48px
    shadow: "0 4px 16px rgba(139, 92, 246, 0.3)"
  button-secondary:
    background: "transparent"
    textColor: "{colors.text}"
    border: "1px solid {colors.border}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 12px 24px
    height: 48px
  button-ghost:
    background: "transparent"
    textColor: "{colors.textSecondary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 16px
  button-icon:
    background: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    size: "44px"
  button-floating:
    background: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    size: "56px"
    shadow: "0 4px 20px rgba(139, 92, 246, 0.4)"
  card-template:
    backgroundColor: "{colors.backgroundSecondary}"
    borderRadius: "{rounded.xl}"
    border: "1px solid {colors.border}"
    overflow: "hidden"
  card-stats:
    backgroundColor: "{colors.backgroundSecondary}"
    borderRadius: "{rounded.lg}"
    border: "1px solid {colors.border}"
    padding: "20px"
  category-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.textSecondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  category-pill-active:
    background: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
    textColor: "#FFFFFF"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  input-text:
    backgroundColor: "{colors.backgroundSecondary}"
    textColor: "{colors.text}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.md}"
    padding: 12px 16px
    height: 48px
  upload-dropzone:
    backgroundColor: "{colors.backgroundSecondary}"
    border: "2px dashed {colors.border}"
    borderRadius: "{rounded.xl}"
    padding: 48px
  modal-overlay:
    background: "rgba(0, 0, 0, 0.8)"
    backdropFilter: "blur(8px)"
  modal-content:
    backgroundColor: "{colors.backgroundSecondary}"
    borderRadius: "{rounded.2xl}"
    padding: 24px
  bottom-nav:
    backgroundColor: "{colors.backgroundSecondary}/95"
    backdropFilter: "blur(16px)"
    borderTop: "1px solid {colors.border}"
    height: 72px
  sidebar:
    backgroundColor: "{colors.backgroundSecondary}"
    width: 256px
    borderRight: "1px solid {colors.border}"
  skeleton:
    backgroundColor: "{colors.surface}"
    highlightColor: "{colors.surfaceLight}"
    borderRadius: "{rounded.lg}"

animations:
  page-transition: "300ms ease-out"
  card-hover-scale: "1.02"
  button-press-scale: "0.98"
  modal-open: "slide-up + fade, 250ms"
  skeleton-shimmer: "2s infinite"
  pulse-glow: "2s ease-in-out infinite"

gradients:
  primary: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
  secondary: "linear-gradient(135deg, #F472B6 0%, #C084FC 100%)"
  dark: "linear-gradient(180deg, #18181B 0%, #09090B 100%)"

shadows:
  sm: "0 1px 2px rgba(0, 0, 0, 0.3)"
  md: "0 4px 12px rgba(0, 0, 0, 0.4)"
  lg: "0 8px 24px rgba(0, 0, 0, 0.5)"
  glow: "0 0 20px rgba(139, 92, 246, 0.4)"
---

## Overview

StyleAI là một AI Photo Template App với phong cách Gen-Z, trendy, mobile-first. App mang đến trải nghiệm lướt và tạo ảnh tương tự TikTok/Instagram với dark theme, gradients màu tím-hồng, và animations mượt mà.

## Design Philosophy

### Dark Theme
Nền tối chủ đạo với:
- Background chính: `#09090B` (nearly black)
- Background secondary: `#18181B` (dark gray)
- Surface: `#27272A` (lighter gray for cards)

### Gradient Accents
Màu tím-hồng là signature của app:
- Primary: `#8B5CF6` (violet)
- Secondary: `#EC4899` (pink)
- Gradient: `linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)`

### Typography
Inter font với weight 600-700 cho headlines, 400-500 cho body. Negative letter-spacing nhẹ (-0.02em) tạo cảm giác hiện đại.

## Pages

### User Pages (Mobile-First)

#### 1. Feed (`/`)
- Full-screen vertical scroll
- Header: Logo + Search + Profile
- Category pills: Horizontal scrollable tabs (All, Trending, New, Anime, Cyberpunk, etc.)
- Template grid: 2-column masonry layout
- Bottom navigation: Home, Discover, Create (+), Notifications, Profile

#### 2. Discover (`/discover`)
- Search functionality
- Trending searches section
- Featured templates

#### 3. Create (`/create`)
- Step-by-step wizard
- Upload photo → Select style → Generate
- Progress indicator

#### 4. Notifications (`/notifications`)
- Notification list with icons
- Types: likes, trending, new styles, comments

#### 5. Profile (`/profile`)
- User info + stats
- Created templates grid
- Settings access

### Admin Pages

#### 1. Dashboard (`/admin`)
- Stats cards: Total templates, pending, approved today, users
- Pending templates queue
- Quick actions

#### 2. Templates (`/admin/templates`)
- All templates list
- Filter by status (Pending/Approved/Rejected)
- Search functionality
- Approve/Reject actions

#### 3. Users (`/admin/users`)
- User list
- Stats overview

#### 4. Settings (`/admin/settings`)
- General settings
- Notifications toggle
- Security options

## Component Library

### Buttons
1. **Primary**: Gradient background, white text, shadow glow
2. **Secondary**: Transparent with border
3. **Ghost**: Transparent, hover effect
4. **Icon**: Circular, for actions
5. **Floating**: FAB for create action, pulse glow animation

### Cards
1. **TemplateCard**: Image preview with hover overlay
2. **CategoryPill**: Selectable category tab
3. **StatsCard**: Dashboard stat display
4. **TemplateCardAdmin**: Admin view with actions

### Modals
1. **TemplateDetail**: Bottom sheet with template info
2. **UploadZone**: Drag & drop image upload
3. **GeneratorModal**: Full-screen generation process

### Navigation
1. **BottomNav**: Mobile bottom navigation
2. **Sidebar**: Admin sidebar navigation
3. **Header**: App header with search

### Feedback
1. **LoadingSpinner**: Animated loading
2. **Skeleton**: Shimmer loading placeholders
3. **Toast**: Notification toasts (success/error/info)

## Animations

- Page transitions: Fade + slide (300ms)
- Card hover: Scale 1.02 + shadow
- Button press: Scale 0.98
- Modal open: Slide up from bottom
- Skeleton loading: Shimmer effect
- Floating button: Pulse glow animation

## Technical Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **State**: Zustand
- **Forms**: React Hook Form + Zod

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # User feed
│   ├── discover/          # Discover page
│   ├── create/            # Create page
│   ├── notifications/     # Notifications page
│   ├── profile/           # Profile page
│   └── admin/
│       ├── layout.tsx     # Admin layout with sidebar
│       ├── page.tsx       # Dashboard
│       ├── templates/     # Templates management
│       ├── users/         # Users management
│       └── settings/      # Settings
├── components/
│   ├── ui/                # Base components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── modal.tsx
│   │   ├── skeleton.tsx
│   │   ├── spinner.tsx
│   │   ├── toast.tsx
│   │   └── index.ts
│   ├── user/               # User-facing components
│   │   ├── template-card.tsx
│   │   ├── category-pill.tsx
│   │   ├── bottom-nav.tsx
│   │   ├── header.tsx
│   │   ├── upload-zone.tsx
│   │   ├── template-detail.tsx
│   │   ├── generator-modal.tsx
│   │   └── index.ts
│   └── admin/              # Admin components
│       ├── sidebar.tsx
│       ├── stats-card.tsx
│       ├── template-card-admin.tsx
│       ├── template-detail-admin.tsx
│       └── index.ts
├── config/
│   ├── design.json        # Design tokens
│   └── ui-config.json     # Component configurations
├── data/
│   └── mock-data.ts       # Mock data
├── lib/
│   └── utils.ts           # Utilities
├── store/
│   └── index.ts           # Zustand store
└── types/
    └── index.ts           # TypeScript types
```
