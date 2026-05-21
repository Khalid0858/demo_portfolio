import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  metadataBase: new URL('https://yourportfolio.vercel.app'),
  title: { default: 'Alex Morgan | Full Stack Developer', template: '%s | Alex Morgan' },
  description: 'Full Stack Developer specializing in React, Next.js, Node.js, and cloud infrastructure. Building performant, scalable web applications.',
  keywords: ['Full Stack Developer', 'React Developer', 'Next.js', 'Node.js', 'Portfolio', 'Web Developer', 'TypeScript'],
  authors: [{ name: 'Alex Morgan', url: 'https://yourportfolio.vercel.app' }],
  creator: 'Alex Morgan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourportfolio.vercel.app',
    title: 'Alex Morgan | Full Stack Developer',
    description: 'Building modern, high-performance web applications with cutting-edge technologies.',
    siteName: 'Alex Morgan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Morgan | Full Stack Developer',
    description: 'Building modern web experiences with cutting-edge technologies.',
    creator: '@alexmorgandev',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f9f9' },
    { media: '(prefers-color-scheme: dark)',  color: '#0a0d16' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
          <Toaster
            position="bottom-right"
            gutter={10}
            toastOptions={{
              duration: 4500,
              style: {
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                borderRadius: '12px',
                padding: '12px 16px',
                background: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))',
                border: '1px solid hsl(var(--border))',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
