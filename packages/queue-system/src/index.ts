import { Queue, Worker, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('queue-system');

// ─── Redis Connection ─────────────────────────────────────────────────────────

let redisConnection: IORedis | null = null;

export function getRedisConnection(): IORedis {
  if (!redisConnection) {
    redisConnection = new IORedis(process.env['REDIS_URL'] ?? 'redis://localhost:6379', {
      maxRetriesPerRequest: null, // Required by BullMQ
      enableReadyCheck: false,
    });
    redisConnection.on('error', (err) => log.error({ err }, 'Redis connection error'));
  }
  return redisConnection;
}

// ─── Queue Factory ────────────────────────────────────────────────────────────

/**
 * Creates a named BullMQ queue with sensible defaults.
 * Each app creates its own queues using this factory.
 */
export function createQueue<T = unknown>(name: string) {
  return new Queue<T>(name, {
    connection: getRedisConnection(),
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
      removeOnComplete: { count: 100 },
      removeOnFail: { count: 500 },
    },
  });
}

// ─── Worker Factory ───────────────────────────────────────────────────────────

export function createWorker<T = unknown>(
  queueName: string,
  processor: (job: { id?: string; name: string; data: T }) => Promise<void>,
  concurrency = 5,
) {
  const worker = new Worker<T>(queueName, processor, {
    connection: getRedisConnection(),
    concurrency,
  });

  worker.on('completed', (job) => log.debug({ jobId: job.id, queue: queueName }, 'Job completed'));
  worker.on('failed', (job, err) =>
    log.error({ jobId: job?.id, queue: queueName, err }, 'Job failed'),
  );

  return worker;
}

// ─── Well-known Queue Names ───────────────────────────────────────────────────

export const QUEUE_NAMES = {
  WEBHOOK_PROCESSING: 'webhook-processing',
  GDPR_CLEANUP: 'gdpr-cleanup',
  AI_PROCESSING: 'ai-processing',
  EMAIL_NOTIFICATIONS: 'email-notifications',
  BILLING_SYNC: 'billing-sync',
  ANALYTICS: 'analytics',
} as const;

export { Queue, Worker, QueueEvents };
