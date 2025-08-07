import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Warwi Publishing - Professional Book Publishing Services',
  description: 'Helping independent authors publish with confidence. From manuscript to marketplace, we offer full publishing and design support on Amazon and other major platforms.',
  keywords: 'book publishing, self-publishing, Amazon publishing, book design, author services',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
