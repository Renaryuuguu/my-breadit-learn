import { cn } from '@/lib/utils'
import './globals.css'
import { Inter } from 'next/font/google'
import NavBar from '@/components/NavBar'

const inter = Inter({
  subsets: ['latin'],
})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn('dark antialiased', inter.className)}>
      <body className="min-h-screen pt-12 antialiased">
        <NavBar />
        <div className="container max-w-7xl mx-auto h-full pt-12"></div>
        {children}
      </body>
    </html>
  )
}
