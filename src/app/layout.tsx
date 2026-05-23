import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'Nex Universe | Video Creator & Editor',
  description: 'Cinematic portfolio of Haitham Lr — Nex Universe. Professional video editor and visual storyteller.',
}
 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
 