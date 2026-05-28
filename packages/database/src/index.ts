import { PrismaClient } from '@prisma/client';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('database');

// ─── Singleton Prisma Client ──────────────────────────────────────────────────
// Prevents multiple instances in development (Next.js hot reload creates new
// module instances, which would exhaust the connection pool).

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: [
      { emit: 'event', level: 'query' },
      { emit: 'event', level: 'error' },
      { emit: 'event', level: 'warn' },
    ],
  });

if (process.env['NODE_ENV'] !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Log slow queries in development
prisma.$on('query', (e) => {
  if (e.duration > 500) {
    log.warn({ duration: e.duration, query: e.query }, 'Slow query detected');
  }
});

prisma.$on('error', (e) => {
  log.error({ message: e.message }, 'Prisma error');
});

export { PrismaClient };
export * from '@prisma/client';
