import { PrismaClient as PrismaLocal } from '@prisma/client'
import Database from 'better-sqlite3'
import path from 'path'
import bcrypt from 'bcryptjs'

// Connect ke Neon (production) pakai env yang sudah ada
const prismaProduction = new PrismaLocal()

async function main() {
  // Buka SQLite lokal
  const dbPath = path.join(process.cwd(), 'prisma', 'dev.db')
  const sqlite = new Database(dbPath)

  console.log('📦 Membaca data dari SQLite lokal...')

  // Export categories
  const categories = sqlite.prepare('SELECT * FROM Category').all() as any[]
  console.log(`Found ${categories.length} categories`)

  // Export portfolios
  const portfolios = sqlite.prepare('SELECT * FROM Portfolio').all() as any[]
  console.log(`Found ${portfolios.length} portfolios`)

  // Export portfolio files
  const files = sqlite.prepare('SELECT * FROM PortfolioFile').all() as any[]
  console.log(`Found ${files.length} portfolio files`)

  // Export site settings
  const settings = sqlite.prepare('SELECT * FROM SiteSettings').all() as any[]
  console.log(`Found ${settings.length} settings`)

  sqlite.close()

  console.log('\n🚀 Mengimport data ke Neon...')

  // Import categories
  for (const cat of categories) {
    await prismaProduction.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description },
      create: {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        createdAt: new Date(cat.createdAt),
        updatedAt: new Date(cat.updatedAt),
      },
    })
  }
  console.log(`✅ ${categories.length} categories imported`)

  // Import portfolios
  for (const p of portfolios) {
    await prismaProduction.portfolio.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        id: p.id,
        categoryId: p.categoryId,
        title: p.title,
        slug: p.slug,
        shortDescription: p.shortDescription,
        fullDescription: p.fullDescription,
        thumbnail: p.thumbnail,
        technologies: p.technologies,
        extraCategories: p.extraCategories,
        demoUrl: p.demoUrl,
        githubUrl: p.githubUrl,
        startDate: p.startDate ? new Date(p.startDate) : null,
        completionDate: p.completionDate ? new Date(p.completionDate) : null,
        status: p.status,
        allowDownload: p.allowDownload === 1,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      },
    })
  }
  console.log(`✅ ${portfolios.length} portfolios imported`)

  // Import portfolio files
  for (const f of files) {
    const existing = await prismaProduction.portfolioFile.findUnique({ where: { id: f.id } })
    if (!existing) {
      await prismaProduction.portfolioFile.create({
        data: {
          id: f.id,
          portfolioId: f.portfolioId,
          fileName: f.fileName,
          fileUrl: f.fileUrl,
          fileType: f.fileType,
          fileSize: f.fileSize,
          allowDownload: f.allowDownload === 1,
          createdAt: new Date(f.createdAt),
        },
      })
    }
  }
  console.log(`✅ ${files.length} files imported`)

  // Import settings
  for (const s of settings) {
    await prismaProduction.siteSettings.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: {
        id: s.id,
        key: s.key,
        value: s.value,
        updatedAt: new Date(s.updatedAt),
      },
    })
  }
  console.log(`✅ ${settings.length} settings imported`)

  console.log('\n🎉 Migrasi data selesai!')
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prismaProduction.$disconnect()
  })
