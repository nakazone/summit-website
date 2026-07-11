import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

// Reuse one client per serverless instance (dev + production) to avoid connection exhaustion
globalForPrisma.prisma = prisma
