'use client'
import { FileText } from 'lucide-react'
import { PublicSidebar } from '@/components/public/PublicSidebar'

export default function CetakNCRPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      
      <PublicSidebar />

      {/* Main Content */}
      <main style={{ flex: 1, padding: '80px 32px', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
          <div style={{ width: 80, height: 80, borderRadius: 16, background: 'var(--surface2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <FileText size={36} style={{ color: 'var(--text3)' }} />
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-.03em', color: 'var(--text)', marginBottom: 12 }}>
            Cetak NCR
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.7 }}>
            Halaman ini masih dalam pengembangan. Fitur cetak NCR akan segera hadir.
          </p>
        </div>
      </main>
    </div>
  )
}
