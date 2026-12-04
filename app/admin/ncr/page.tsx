'use client'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, Trash2, Download, AlertCircle, CheckCircle } from 'lucide-react'
import { toast } from '@/components/ui/Toast'

export default function AdminNCRPage() {
  const [uploading, setUploading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [stats, setStats] = useState<{ total: number } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/ncr')
      const data = await res.json()
      setStats({ total: data.length })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (!['csv', 'xlsx', 'xls'].includes(ext || '')) {
      toast.error('Format file harus CSV atau Excel')
      return
    }

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/ncr', {
        method: 'POST',
        body: formData,
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || 'Upload gagal')
        return
      }

      toast.success(`${result.count} data berhasil diupload`)
      await fetchStats()
    } catch (error) {
      toast.error('Terjadi kesalahan saat upload')
      console.error('Upload error:', error)
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleDelete = async () => {
    if (!confirm('Yakin ingin menghapus semua data NCR? Tindakan ini tidak bisa dibatalkan.')) return

    setDeleting(true)
    try {
      const res = await fetch('/api/ncr', { method: 'DELETE' })
      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || 'Gagal menghapus data')
        return
      }

      toast.success('Semua data NCR berhasil dihapus')
      setStats(null)
    } catch (error) {
      toast.error('Terjadi kesalahan')
      console.error('Delete error:', error)
    } finally {
      setDeleting(false)
    }
  }

  const handleDownload = () => {
    window.location.href = '/api/ncr/download'
  }

  useState(() => {
    fetchStats()
  })

  return (
    <div style={{ maxWidth: 800 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-.03em', color: 'var(--text)', marginBottom: 4 }}>
          Data NCR
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text3)' }}>
          Upload dan kelola data Non-Conformance Report
        </p>
      </motion.div>

      {/* Stats */}
      {stats && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(52,211,153,.1)', border: '1px solid rgba(52,211,153,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={18} style={{ color: '#34d399' }} />
          </div>
          <div>
            <p style={{ fontSize: 11.5, color: 'var(--text3)', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '.03em', fontWeight: 500 }}>
              Total Data
            </p>
            <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', letterSpacing: '-.02em' }}>
              {stats.total.toLocaleString()} records
            </p>
          </div>
        </div>
      )}

      {/* Upload section */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, marginBottom: 20 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Upload Data</h2>
        </div>

        <div style={{ padding: 20 }}>
          {/* Info box */}
          <div style={{ background: 'rgba(59,130,246,.05)', border: '1px solid rgba(59,130,246,.15)', borderRadius: 10, padding: '12px 14px', marginBottom: 20, display: 'flex', gap: 10 }}>
            <AlertCircle size={16} style={{ color: '#3b82f6', flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Format file:</strong> CSV atau Excel (.xlsx, .xls)
              <br />
              <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Kolom wajib:</strong> No NCR, Nama Proses
              <br />
              Upload baru akan <strong>menggantikan</strong> semua data lama.
            </div>
          </div>

          {/* Upload button */}
          <div style={{ display: 'flex', gap: 10 }}>
            <label
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 10,
                background: uploading ? 'var(--surface2)' : 'var(--accent)',
                color: '#fff',
                fontSize: 13.5,
                fontWeight: 500,
                cursor: uploading ? 'not-allowed' : 'pointer',
                transition: 'all .18s',
                border: 'none',
                opacity: uploading ? 0.6 : 1,
              }}
              onMouseEnter={(e) => {
                if (!uploading) {
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(79,70,229,.25)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Upload size={16} />
              {uploading ? 'Mengupload...' : 'Upload File'}
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleUpload}
                disabled={uploading}
                style={{ display: 'none' }}
              />
            </label>

            {stats && stats.total > 0 && (
              <>
                <button
                  onClick={handleDownload}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 18px',
                    borderRadius: 10,
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: 13.5,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all .18s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border2)'
                    e.currentTarget.style.background = 'var(--surface)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.background = 'var(--surface2)'
                  }}
                >
                  <Download size={16} />
                  Download
                </button>

                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 18px',
                    borderRadius: 10,
                    background: 'rgba(239,68,68,.1)',
                    border: '1px solid rgba(239,68,68,.2)',
                    color: '#ef4444',
                    fontSize: 13.5,
                    fontWeight: 500,
                    cursor: deleting ? 'not-allowed' : 'pointer',
                    transition: 'all .18s',
                    opacity: deleting ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (!deleting) {
                      e.currentTarget.style.borderColor = 'rgba(239,68,68,.3)'
                      e.currentTarget.style.background = 'rgba(239,68,68,.15)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!deleting) {
                      e.currentTarget.style.borderColor = 'rgba(239,68,68,.2)'
                      e.currentTarget.style.background = 'rgba(239,68,68,.1)'
                    }
                  }}
                >
                  <Trash2 size={16} />
                  {deleting ? 'Menghapus...' : 'Hapus Semua'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Kolom yang Dibutuhkan</h2>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px 16px', fontSize: 12.5, color: 'var(--text2)' }}>
            {[
              'No NCR', 'Tgl Terbit', 'Nomor PO', 'Kode Material', 'Nama Proses',
              'Qty OK', 'Qty NOK', 'Uraian Ketidaksesuaian', 'Nama Vendor', 'Akar Masalah',
              'Projek', 'Unit Tujuan', 'Inspektor QC', 'Group Inspektor', 'Acuan Pemeriksaan',
              'Nomor GR/JP', 'Disposisi', 'Tanggal Tindak Lanjut', 'Tindakan Perbaikan',
              'Deskripsi Tindak Lanjut', 'Tanggal Penutupan', 'Catatan', 'Verifikasi Inspektor', 'Status',
            ].map((col) => (
              <div key={col} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text3)' }} />
                {col}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
