import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { AppProvider } from '@/contexts/AppContext'
import { DemoNav } from '@/components/layout/DemoNav'
import './globals.css'

export const metadata: Metadata = {
  title: 'SPEL — Prototipo',
  description: 'Prototipo interactivo SPEL · Solo para validación interna',
}
export const viewport: Viewport = { themeColor: '#1a9e6e', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={GeistSans.variable}>
      <body className="font-sans antialiased">
        <AppProvider>
          {children}
          <DemoNav />
        </AppProvider>
      </body>
    </html>
  )
}
