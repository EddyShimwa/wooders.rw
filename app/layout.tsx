import type { Metadata } from 'next'
import { Archivo, Martian_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { QueryProvider } from './providers'
import { Footer } from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
  axes: ['wdth'],
})

const martianMono = Martian_Mono({
  subsets: ['latin'],
  variable: '--font-martian',
  display: 'swap',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'Wooders Rwanda | Handcrafted Wood Products',
  description:
    'Handcrafted wooden furniture and decor made in Rwanda for homes and businesses. Chat with us on WhatsApp to order.',
  icons: {
    icon: '/images/favicon.png',
  },
}

export const viewport = {
  themeColor: '#100c0a',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${martianMono.variable}`}>
      <body className="bg-void font-sans text-ink antialiased">
        <QueryProvider>
          <TooltipProvider>
            {children}
            <Footer />
            <WhatsAppFloat />
            <Toaster />
            <Sonner />
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
