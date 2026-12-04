'use client'
import { FileText } from 'lucide-react'
import Link from 'next/link'
import { PublicSidebar } from '@/components/public/PublicSidebar'

export default function CetakNCRPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      
      <PublicSidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Sticky top navbar */}
        <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'var(--bg)', backdropFilter: 'blur(14px)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ padding: '0 32px', display: 'flex', alignItems: 'center', height: 56, gap: 16, justifyContent: 'flex-end' }}>
            <Link href="/presentation"
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 8, border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 12.5, fontWeight: 500, transition: 'border-color .18s, color .18s', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}>
              Presentasi
            </Link>
            <Link href="/admin/login"
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 8, border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 12.5, fontWeight: 500, transition: 'border-color .18s, color .18s', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}>
              Admin
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '80px 32px' }}>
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
    </div>
  )
}
