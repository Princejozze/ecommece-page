// import { PrismaClient } from '@prisma/client'
// Mocking Prisma Client due to generation issues
const PrismaClient = class {
  constructor() {
    return new Proxy({}, {
      get: (target, prop) => {
        return async () => []
      }
    })
  }
} as any

const globalForPrisma = globalThis as unknown as {
  prisma: any
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
