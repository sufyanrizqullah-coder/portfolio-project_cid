'use client'
import Link from 'next/link'
import { Home, FileText } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export default function CetakNCRPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      
      {/* ── Navbar ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'var(--bg)', backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', height: 56, gap: 20 }}>
          
          {/* Logo */}
          <span style={{ fontWeight: 700, fontSize: 20, color: 'var(--text)', letterSpacing: '-.03em', flexShrink: 0 }}>
            Portfolio<span style={{ color: 'var(--accent)' }}>.</span>
          </span>

          <div style={{ flex: 1 }} />

          {/* Navigation */}
          <Link href="/"
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 8, border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 12.5, fontWeight: 500, transition: 'border-color .18s, color .18s', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}>
            <Home size={12} /> Home
          </Link>
          <Link href="/cetak-ncr"
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 8, border: '1px solid var(--accent)', background: 'rgba(79,142,247,.12)', color: 'var(--accent)', fontSize: 12.5, fontWeight: 500, textDecoration: 'none' }}>
            <FileText size={12} /> Cetak NCR
          </Link>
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
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '80px 32px' }}>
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
