'use client'

import { SignUp } from '@clerk/react'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-950 via-zinc-950 to-pink-950 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            Join StyleAI
          </h1>
          <p className="text-zinc-400 mt-2">
            Create your account and start styling
          </p>
        </div>
        <SignUp />
      </div>
    </div>
  )
}
