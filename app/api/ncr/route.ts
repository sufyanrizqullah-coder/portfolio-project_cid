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

    // Map columns and insert records
    const records = data.map((row: any) => ({
      noNcr: String(row['No NCR'] || row['No. NCR'] || ''),
      tglTerbit: row['Tgl Terbit'] || row['Tanggal Terbit'] || null,
      nomorPo: row['Nomor PO'] || null,
      kodeMaterial: row['Kode Material'] || null,
      namaProses: String(row['Nama Proses'] || ''),
      qtyOk: row['Qty OK'] || null,
      qtyNok: row['Qty NOK'] || null,
      uraianKetidaksesuaian: row['Uraian Ketidaksesuaian'] || null,
      namaVendor: row['Nama Vendor'] || null,
      akarMasalah: row['Akar Masalah'] || null,
      projek: row['Projek'] || null,
      unitTujuan: row['Unit Tujuan'] || null,
      inspektorQc: row['Inspektor QC'] || null,
      groupInspektor: row['Group Inspektor'] || null,
      acuanPemeriksaan: row['Acuan Pemeriksaan'] || null,
      nomorGrJp: row['Nomor GR/JP'] || null,
      disposisi: row['Disposisi'] || null,
      tanggalTindakLanjut: row['Tanggal Tindak Lanjut'] || row['Tanggal Tindak Lanjut Pertama'] || null,
      tindakanPerbaikan: row['Tindakan Perbaikan'] || null,
      deskripsiTindakLanjut: row['Deskripsi Tindak Lanjut'] || row['Deskripsi Tindak Lanjut Pertama'] || null,
      tanggalPenutupan: row['Tanggal Penutupan'] || null,
      catatan: row['Catatan'] || null,
      verifikasiInspektor: row['Verifikasi Inspektor'] || null,
      status: row['Status'] || null,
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
