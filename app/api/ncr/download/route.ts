import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import * as XLSX from 'xlsx'

const prisma = new PrismaClient()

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

    if (!records.length) {
      return NextResponse.json(
        { error: 'No records found' },
        { status: 404 }
      )
    }

    // Map records to Excel format
    const excelData = records.map((record, index) => ({
      'No': index + 1,
      'No NCR': record.noNcr,
      'Tgl Terbit': record.tglTerbit || '',
      'Nomor PO': record.nomorPo || '',
      'Kode Material': record.kodeMaterial || '',
      'Nama Proses': record.namaProses,
      'Qty OK': record.qtyOk || '',
      'Qty NOK': record.qtyNok || '',
      'Uraian Ketidaksesuaian': record.uraianKetidaksesuaian || '',
      'Nama Vendor': record.namaVendor || '',
      'Akar Masalah': record.akarMasalah || '',
      'Projek': record.projek || '',
      'Unit Tujuan': record.unitTujuan || '',
      'Inspektor QC': record.inspektorQc || '',
      'Group Inspektor': record.groupInspektor || '',
      'Acuan Pemeriksaan': record.acuanPemeriksaan || '',
      'Nomor GR/JP': record.nomorGrJp || '',
      'Disposisi': record.disposisi || '',
      'Tanggal Tindak Lanjut': record.tanggalTindakLanjut || '',
      'Tindakan Perbaikan': record.tindakanPerbaikan || '',
      'Deskripsi Tindak Lanjut': record.deskripsiTindakLanjut || '',
      'Tanggal Penutupan': record.tanggalPenutupan || '',
      'Catatan': record.catatan || '',
      'Verifikasi Inspektor': record.verifikasiInspektor || '',
      'Status': record.status || '',
    }))

    // Create workbook
    const worksheet = XLSX.utils.json_to_sheet(excelData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data NCR')

    // Generate buffer
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })

    // Set filename
    const filename = namaProses
      ? `NCR_${namaProses.replace(/\s+/g, '_')}_${Date.now()}.xlsx`
      : `NCR_All_${Date.now()}.xlsx`

    // Return file
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error('Error downloading NCR:', error)
    return NextResponse.json(
      { error: 'Failed to download NCR' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
