import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

const jetBrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'GIS Protocol | The First Mycelial Network Cryptocurrency',
  description: 'GIS connects decentralized finance through nature-inspired networks. Built on Solana, powered by mycelial intelligence.',
  keywords: 'GIS, cryptocurrency, token, mycelial network, Solana, blockchain, Web3, DeFi, presale',
  openGraph: {
    title: 'GIS Protocol - Mycelial Network meets Blockchain',
    description: 'Revolutionary cryptocurrency based on nature-inspired mycelial networks',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#10b981',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
