import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vinzent Schubert — CS @ SJSU',
  description: 'ML + full‑stack projects, research, and experience.',
  openGraph: {
    title: 'Vinzent Schubert — Portfolio',
    description: 'ML + full‑stack projects, research, and experience.',
    images: ['/og.png']
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="min-h-dvh mx-auto max-w-5xl px-4">
          {children}
        </div>
      </body>
    </html>
  )
} 