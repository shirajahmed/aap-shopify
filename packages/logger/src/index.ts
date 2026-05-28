import pino from 'pino';

const isDev = process.env['NODE_ENV'] !== 'production';

/**
 * Structured JSON logger using pino.
 * In dev: pretty-prints. In prod: outputs JSON for log aggregators (Datadog, CloudWatch, etc.)
 */
export const logger = pino({
  level: process.env['LOG_LEVEL'] ?? (isDev ? 'debug' : 'info'),
  ...(isDev && {
    transport: {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'SYS:standard', ignore: 'pid,hostname' },
    },
  }),
  base: { env: process.env['NODE_ENV'] },
  redact: {
    // Never log sensitive fields
    paths: ['accessToken', 'password', 'secret', 'apiKey', 'authorization', '*.accessToken'],
    censor: '[REDACTED]',
  },
});

/** Creates a child logger scoped to an app and optional merchant. */
export function createAppLogger(appId: string, merchantId?: string) {
  return logger.child({ appId, ...(merchantId && { merchantId }) });
}

export type Logger = typeof logger;
