import type { Metadata, Viewport } from 'next';
import { AuthProvider } from '@/components/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'StyleAI - AI Photo Template Generator',
  description: 'Transform your photos with AI-powered style templates. Create stunning images with trending styles like anime, cyberpunk, vintage, and more.',
  keywords: ['AI', 'photo', 'template', 'style', 'generator', 'image'],
  authors: [{ name: 'StyleAI' }],
  openGraph: {
    title: 'StyleAI - AI Photo Template Generator',
    description: 'Transform your photos with AI-powered style templates',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#09090B',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%238B5CF6'/><stop offset='100%' stop-color='%23EC4899'/></linearGradient></defs><circle cx='50' cy='50' r='45' fill='url(%23g)'/><text x='50' y='65' font-size='50' text-anchor='middle' fill='white'>✨</text></svg>" />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
