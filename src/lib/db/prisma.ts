import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma?: PrismaClient }

function createPrismaClient() {
  const url = process.env.DATABASE_URL ?? ''

  // Prisma Accelerate URLs go over HTTP; plain Postgres URLs need the pg adapter
  if (/^prisma(\+postgres)?:\/\//.test(url)) {
    return new PrismaClient({ accelerateUrl: url })
  }

  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: url }),
  })
}

export const prisma = globalForPrisma.prisma || createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
