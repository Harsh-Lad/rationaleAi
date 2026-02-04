import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RationaleAI - Learn About Bias',
  description: 'A kids-friendly platform to understand bias, stereotypes, and one-sided narratives in digital content.',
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
