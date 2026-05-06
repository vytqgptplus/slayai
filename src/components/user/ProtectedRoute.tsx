'use client'

import { useAuth, Show, SignInButton, SignUpButton } from '@clerk/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Shield } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const { isLoaded, isSignedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/')
    }
  }, [isLoaded, isSignedIn, router])

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isSignedIn) {
    if (fallback) return <>{fallback}</>
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-6">
          <Shield className="w-8 h-8 text-zinc-500" />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">
          Authentication Required
        </h2>
        <p className="text-zinc-400 text-center mb-8 max-w-md">
          Please sign in to access this feature
        </p>
        <div className="flex gap-3">
          <SignInButton mode="modal">
            <button className="px-6 py-3 text-sm font-medium text-zinc-300 hover:text-white transition-colors border border-zinc-700 rounded-lg">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="px-6 py-3 text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors">
              Create Account
            </button>
          </SignUpButton>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
