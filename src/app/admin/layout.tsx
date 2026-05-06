import type { Metadata } from 'next';
import { AdminSidebar } from '@/components/admin';

export const metadata: Metadata = {
  title: 'Admin Dashboard - StyleAI',
  description: 'StyleAI Admin Dashboard',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
