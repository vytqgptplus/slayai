'use client'

import { ClerkProvider } from '@clerk/nextjs'

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: undefined,
        variables: {
          colorPrimary: '#8B5CF6',
          colorBackground: '#09090B',
          colorInputBackground: '#18181B',
          colorInputText: '#FAFAFA',
          colorText: '#FAFAFA',
          colorTextSecondary: '#A1A1AA',
          borderRadius: '12px',
        },
        elements: {
          card: 'bg-zinc-900 border border-zinc-800 shadow-2xl',
          headerTitle: 'text-zinc-100',
          headerSubtitle: 'text-zinc-400',
          formButtonPrimary: 'bg-violet-600 hover:bg-violet-700 text-white',
          socialButtonsBlockButton: 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700',
          dividerText: 'text-zinc-400',
          dividerLine: 'bg-zinc-700',
          footerActionLink: 'text-violet-400 hover:text-violet-300',
          input: 'bg-zinc-800 border-zinc-700 text-white focus:border-violet-500',
          inputLabel: 'text-zinc-300',
          inputError: 'text-red-400',
          formFieldError: 'text-red-400',
        },
      }}
    >
      {children}
    </ClerkProvider>
  )
}
