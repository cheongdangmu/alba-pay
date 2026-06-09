import { PrismaClient } from '@prisma/client';

/** 전역 단일 PrismaClient 인스턴스 (개발 중 핫리로드로 인한 커넥션 누수 방지) */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
