import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Medictour - World Class Medical Care in Kerala',
  description: 'Experience world-class medical care blended with Kerala\'s ancient healing traditions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico?v=5" />
      </head>
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  )
}