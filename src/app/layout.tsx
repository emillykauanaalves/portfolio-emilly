import type { Metadata } from 'next'
import { Inter, Bodoni_Moda } from 'next/font/google'
import { Suspense } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Emilly Kauana Alves — Portfólio',
  description:
    'Portfólio de Emilly Kauana Alves — jornalismo, audiovisual, fotografia e produções gráficas.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
   <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${bodoni.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased bg-[#FAFAFA] text-[#141414] selection:bg-[#141414] selection:text-[#FAFAFA]">
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <div className="flex-1">{children}</div>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  )
}