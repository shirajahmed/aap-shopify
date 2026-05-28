import { prisma } from './db';
import { FREE_LIMIT } from './generate-alt';

function currentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export async function getUsage(shop: string): Promise<{ count: number; limit: number }> {
  const monthKey = currentMonthKey();
  const row = await prisma.usageCounter.findUnique({ where: { shop } });
  const count = row?.monthKey === monthKey ? row.count : 0;
  return { count, limit: FREE_LIMIT };
}

export async function incrementUsage(shop: string): Promise<void> {
  const monthKey = currentMonthKey();
  await prisma.usageCounter.upsert({
    where: { shop },
    update: {
      count: { increment: 1 },
      monthKey,
    },
    create: { shop, monthKey, count: 1 },
  });
}

export async function isWithinLimit(shop: string): Promise<boolean> {
  const { count, limit } = await getUsage(shop);
  return count < limit;
}
