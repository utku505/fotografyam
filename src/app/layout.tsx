import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PhotoShare - Fotoğraflarını Paylaş',
  description: 'Modern fotoğraf paylaşım platformu. Fotoğraflarını paylaş, arkadaşlarını takip et ve keşfet.',
  keywords: ['fotoğraf', 'paylaşım', 'sosyal medya', 'instagram', 'photoshare'],
  authors: [{ name: 'PhotoShare Team' }],
  creator: 'PhotoShare',
  publisher: 'PhotoShare',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'PhotoShare - Fotoğraflarını Paylaş',
    description: 'Modern fotoğraf paylaşım platformu. Fotoğraflarını paylaş, arkadaşlarını takip et ve keşfet.',
    url: '/',
    siteName: 'PhotoShare',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PhotoShare',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PhotoShare - Fotoğraflarını Paylaş',
    description: 'Modern fotoğraf paylaşım platformu. Fotoğraflarını paylaş, arkadaşlarını takip et ve keşfet.',
    images: ['/og-image.jpg'],
    creator: '@photoshare',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-background">
            {children}
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}