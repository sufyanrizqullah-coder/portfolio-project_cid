'use client'
import { useState, useEffect } from 'react'
import { FileText, Search, Download, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { PublicSidebar } from '@/components/public/PublicSidebar'

interface NcrRecord {
  id: string
  noNcr: string
  tglTerbit: string | null
  nomorPo: string | null
  kodeMaterial: string | null
  namaProses: string
  qtyOk: string | null
  qtyNok: string | null
  uraianKetidaksesuaian: string | null
  namaVendor: string | null
  status: string | null
}

export default function CetakNCRPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [records, setRecords] = useState<NcrRecord[]>([])
  const [filteredRecords, setFilteredRecords] = useState<NcrRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  // Fetch all records on mount
  useEffect(() => {
    fetch('/api/ncr')
      .then((r) => r.json())
      .then((data) => {
        setRecords(data)
        setFilteredRecords(data)
      })
      .catch((err) => console.error('Error fetching NCR:', err))
      .finally(() => setLoading(false))
  }, [])

  // Filter records when search changes
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredRecords(records)
      return
    }

    const filtered = records.filter((r) =>
      r.namaProses.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredRecords(filtered)
  }, [searchTerm, records])

  const handleDownload = async () => {
    setDownloading(true)
    try {
      const url = searchTerm.trim()
        ? `/api/ncr/download?namaProses=${encodeURIComponent(searchTerm)}`
        : '/api/ncr/download'

      window.location.href = url
    } catch (error) {
      console.error('Download error:', error)
    } finally {
      setTimeout(() => setDownloading(false), 1000)
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <PublicSidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Sticky top navbar */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 40,
            background: 'var(--bg)',
            backdropFilter: 'blur(14px)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              padding: '0 32px',
              display: 'flex',
              alignItems: 'center',
              height: 56,
              gap: 16,
              justifyContent: 'flex-end',
            }}
          >
            <Link
              href="/presentation"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 13px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                color: 'var(--text2)',
                fontSize: 12.5,
                fontWeight: 500,
                transition: 'border-color .18s, color .18s',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border2)'
                e.currentTarget.style.color = 'var(--text)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text2)'
              }}
            >
              Presentasi
            </Link>
            <Link
              href="/admin/login"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 13px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                color: 'var(--text2)',
                fontSize: 12.5,
                fontWeight: 500,
                transition: 'border-color .18s, color .18s',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border2)'
                e.currentTarget.style.color = 'var(--text)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text2)'
              }}
            >
              Admin
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '40px 32px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
              <h1
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-.03em',
                  color: 'var(--text)',
                  marginBottom: 8,
                }}
              >
                Cetak NCR
              </h1>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>
                Filter data NCR berdasarkan Nama Proses dan download hasilnya sebagai file Excel
              </p>
            </div>

            {/* Search & Download */}
            <div
              style={{
                display: 'flex',
                gap: 12,
                marginBottom: 24,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text3)',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  type="text"
                  placeholder="Cari berdasarkan Nama Proses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px 10px 40px',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    color: 'var(--text)',
                    fontSize: 13.5,
                    outline: 'none',
                    transition: 'border-color .15s',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
              </div>

              <button
                onClick={handleDownload}
                disabled={downloading || filteredRecords.length === 0}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 20px',
                  borderRadius: 10,
                  background: downloading || filteredRecords.length === 0 ? 'var(--surface2)' : 'var(--accent)',
                  border: 'none',
                  color: '#fff',
                  fontSize: 13.5,
                  fontWeight: 500,
                  cursor: downloading || filteredRecords.length === 0 ? 'not-allowed' : 'pointer',
                  transition: 'all .18s',
                  opacity: downloading || filteredRecords.length === 0 ? 0.5 : 1,
                }}
                onMouseEnter={(e) => {
                  if (!downloading && filteredRecords.length > 0) {
                    e.currentTarget.style.transform = 'translateY(-1px)'
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(79,70,229,.25)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {downloading ? <Loader2 size={16} style={{ animation: 'spin .7s linear infinite' }} /> : <Download size={16} />}
                {downloading ? 'Downloading...' : 'Download Excel'}
              </button>
            </div>

            {/* Results count */}
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                marginBottom: 20,
                fontSize: 13,
                color: 'var(--text2)',
              }}
            >
              Ditemukan <strong style={{ color: 'var(--text)' }}>{filteredRecords.length}</strong> data
              {searchTerm && (
                <>
                  {' '}
                  untuk "<strong style={{ color: 'var(--accent)' }}>{searchTerm}</strong>"
                </>
              )}
            </div>

            {/* Table */}
            {loading ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: 60,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                }}
              >
                <Loader2 size={32} style={{ color: 'var(--text3)', animation: 'spin .7s linear infinite', margin: '0 auto 12px' }} />
                <p style={{ fontSize: 13, color: 'var(--text3)' }}>Memuat data...</p>
              </div>
            ) : filteredRecords.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: 60,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                }}
              >
                <FileText size={48} style={{ color: 'var(--text3)', margin: '0 auto 12px' }} />
                <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 4 }}>
                  {searchTerm ? 'Tidak ada data yang sesuai' : 'Belum ada data NCR'}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text3)' }}>
                  {searchTerm ? 'Coba kata kunci lain' : 'Upload data di halaman Admin'}
                </p>
              </div>
            ) : (
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  overflow: 'hidden',
                }}
              >
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ background: 'var(--surface2)', borderBottom: '1px solid var(--border)' }}>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text2)', fontSize: 12 }}>
                          No NCR
                        </th>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text2)', fontSize: 12 }}>
                          Nama Proses
                        </th>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text2)', fontSize: 12 }}>
                          Tgl Terbit
                        </th>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text2)', fontSize: 12 }}>
                          Vendor
                        </th>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text2)', fontSize: 12 }}>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.map((record, index) => (
                        <tr
                          key={record.id}
                          style={{
                            borderBottom: index < filteredRecords.length - 1 ? '1px solid var(--border)' : 'none',
                            transition: 'background .15s',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface2)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          <td style={{ padding: '12px 16px', color: 'var(--text)' }}>{record.noNcr}</td>
                          <td style={{ padding: '12px 16px', color: 'var(--text)', fontWeight: 500 }}>
                            {record.namaProses}
                          </td>
                          <td style={{ padding: '12px 16px', color: 'var(--text2)' }}>{record.tglTerbit || '-'}</td>
                          <td style={{ padding: '12px 16px', color: 'var(--text2)' }}>{record.namaVendor || '-'}</td>
                          <td style={{ padding: '12px 16px' }}>
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '3px 10px',
                                borderRadius: 6,
                                fontSize: 11.5,
                                fontWeight: 500,
                                background: 'var(--surface2)',
                                border: '1px solid var(--border)',
                                color: 'var(--text2)',
                              }}
                            >
                              {record.status || 'N/A'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
