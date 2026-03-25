'use client'

import Sidebar from './Sidebar'
import Header from './Header'

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#0B0B0C] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {children}
          {/* Footer */}
          <footer className="px-6 py-4 border-t border-white/[0.04] mt-8">
            <p className="text-xs text-white/20 text-center">Démo — Codaryn Software Studio</p>
          </footer>
        </main>
      </div>
    </div>
  )
}
