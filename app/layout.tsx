import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Design Synthesis | Research Driven Architecture & Interior Design',
  description: 'Design Synthesis is a premium architecture and interior design firm based in Surat, Gujarat, India. We create research-driven, human-centered spaces that balance emotion, functionality, and nature.',
  keywords: ['architecture', 'interior design', 'luxury architecture', 'Surat', 'Gujarat', 'India', 'residential design', 'commercial architecture'],
  authors: [{ name: 'Design Synthesis' }],
  creator: 'Design Synthesis',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://designsynthesis.in',
    siteName: 'Design Synthesis',
    title: 'Design Synthesis | Research Driven Architecture & Interior Design',
    description: 'Premium architecture and interior design firm creating research-driven, human-centered spaces.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Design Synthesis | Architecture & Interior Design',
    description: 'Premium architecture and interior design firm creating research-driven, human-centered spaces.',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1816' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
