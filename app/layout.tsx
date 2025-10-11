import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RIDE — Crypto Ride-Sharing (Austin, TX)',
  description: 'RIDE is an Austin-based Web3 ride-sharing platform: Uber-like experience with secure escrow payments, powered exclusively by RIDE Coin.',
  keywords: ['RIDE', 'crypto', 'ride-sharing', 'Web3', 'Austin', 'Texas', 'BSC', 'blockchain', 'escrow'],
  authors: [{ name: 'RIDE Labs' }],
  openGraph: {
    title: 'RIDE — Crypto Ride-Sharing',
    description: 'Austin-based Web3 ride-sharing platform with secure escrow payments',
    url: 'https://ride.app',
    siteName: 'RIDE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RIDE - Crypto Ride-Sharing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RIDE — Crypto Ride-Sharing',
    description: 'Austin-based Web3 ride-sharing platform with secure escrow payments',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

