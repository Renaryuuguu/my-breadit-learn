import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'

import NavBar from '@/components/NavBar'
import { cn } from '@/lib/utils'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
})
export default function RootLayout({
  children,
  authModal,
}: Readonly<{
  children: React.ReactNode
  authModal: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn('dark antialiased', inter.className)}>
      <body className="min-h-screen pt-12 antialiased">
        <NavBar />
        {authModal}
        <div className="container max-w-7xl mx-auto h-full pt-12">
          {children}
        </div>
        <Toaster richColors closeButton />
      </body>
    </html>
  )
}
