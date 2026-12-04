import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Test 1: Check if model exists
    const count = await prisma.ncrRecord.count()
    
    // Test 2: Try to create one record
    const test = await prisma.ncrRecord.create({
      data: {
        noNcr: 'TEST001',
        namaProses: 'Test Process',
      },
    })

    return NextResponse.json({
      success: true,
      count,
      test,
    })
  } catch (error: any) {
    return NextResponse.json({
      error: error.message,
      stack: error.stack,
    }, { status: 500 })
  }
}
