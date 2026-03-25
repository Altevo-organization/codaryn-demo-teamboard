import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TeamBoard — Équipe Orbit',
  description: 'Intranet & gestion d\'équipe — Démo Codaryn Software Studio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-[#0B0B0C] text-white antialiased">{children}</body>
    </html>
  )
}
