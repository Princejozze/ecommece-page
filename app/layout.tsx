import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Cart } from '@/components/shop/Cart'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Marine Design & Smart IoT Commerce | Custom Vessel Design & Electronics',
  description: 'Professional marine engineering services and smart IoT solutions. Custom vessel design, marine drawings, electronics automation, and Arduino-compatible components.',
  keywords: 'marine design, vessel design, IoT solutions, Arduino, smart electronics, marine engineering, boat design, yacht design, submarine design',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <Cart />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}
