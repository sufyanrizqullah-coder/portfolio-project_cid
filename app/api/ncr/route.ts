import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import * as XLSX from 'xlsx'

// GET - Fetch NCR records with optional filter
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const namaProses = searchParams.get('namaProses')

    const where = namaProses
      ? {
          namaProses: {
            contains: namaProses,
            mode: 'insensitive' as const,
          },
        }
      : {}

    const records = await prisma.ncrRecord.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(records)
  } catch (error: any) {
    console.error('Error fetching NCR records:', error)
    return NextResponse.json(
      { error: 'Failed to fetch NCR records', details: error.message },
      { status: 500 }
    )
  }
}

// POST - Upload CSV/Excel file
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Read file buffer
    const buffer = Buffer.from(await file.arrayBuffer())
    const workbook = XLSX.read(buffer, { type: 'buffer' })

    // Get first sheet
    const sheetName = workbook.SheetNames[0]
    const sheet = workbook.Sheets[sheetName]

    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(sheet)

    if (!data.length) {
      return NextResponse.json({ error: 'File is empty' }, { status: 400 })
    }

    // Clear existing records (optional - remove if you want to append)
    await prisma.ncrRecord.deleteMany()

    // Helper: convert any value to string or null
    const toStr = (val: any): string | null => {
      if (val === null || val === undefined || val === '') return null
      return String(val)
    }

    // Map columns and insert records
    const records = data.map((row: any) => ({
      noNcr: String(row['No NCR'] || row['No. NCR'] || ''),
      tglTerbit: toStr(row['Tgl Terbit'] || row['Tanggal Terbit']),
      nomorPo: toStr(row['Nomor PO']),
      kodeMaterial: toStr(row['Kode Material']),
      namaProses: String(row['Nama Proses'] || ''),
      qtyOk: toStr(row['Qty OK']),
      qtyNok: toStr(row['Qty NOK']),
      uraianKetidaksesuaian: toStr(row['Uraian Ketidaksesuaian']),
      namaVendor: toStr(row['Nama Vendor']),
      akarMasalah: toStr(row['Akar Masalah']),
      projek: toStr(row['Projek']),
      unitTujuan: toStr(row['Unit Tujuan']),
      inspektorQc: toStr(row['Inspektor QC']),
      groupInspektor: toStr(row['Group Inspektor']),
      acuanPemeriksaan: toStr(row['Acuan Pemeriksaan']),
      nomorGrJp: toStr(row['Nomor GR/JP']),
      disposisi: toStr(row['Disposisi']),
      tanggalTindakLanjut: toStr(row['Tanggal Tindak Lanjut'] || row['Tanggal Tindak Lanjut Pertama']),
      tindakanPerbaikan: toStr(row['Tindakan Perbaikan']),
      deskripsiTindakLanjut: toStr(row['Deskripsi Tindak Lanjut'] || row['Deskripsi Tindak Lanjut Pertama']),
      tanggalPenutupan: toStr(row['Tanggal Penutupan']),
      catatan: toStr(row['Catatan']),
      verifikasiInspektor: toStr(row['Verifikasi Inspektor']),
      status: toStr(row['Status']),
    }))

    // Insert all records
    await prisma.ncrRecord.createMany({
      data: records,
      skipDuplicates: true,
    })

    return NextResponse.json({
      success: true,
      count: records.length,
      message: `${records.length} records uploaded successfully`,
    })
  } catch (error: any) {
    console.error('Error uploading NCR file:', error)
    return NextResponse.json(
      { error: 'Failed to upload file', details: error.message },
      { status: 500 }
    )
  } finally {
    // shared prisma client — no disconnect needed
  }
}

// DELETE - Clear all NCR records
export async function DELETE() {
  try {
    await prisma.ncrRecord.deleteMany()
    return NextResponse.json({ success: true, message: 'All records deleted' })
  } catch (error: any) {
    console.error('Error deleting NCR records:', error)
    return NextResponse.json(
      { error: 'Failed to delete records', details: error.message },
      { status: 500 }
    )
  }
}
