import { AuthHeader } from '@/components/user'
import { BottomNav } from '@/components/user/BottomNav'

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <AuthHeader />
      <main className="pb-20">{children}</main>
      <BottomNav />
    </div>
  )
}
