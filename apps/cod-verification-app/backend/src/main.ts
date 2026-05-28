import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('cod-verification-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  app.setGlobalPrefix('api/v1');

  // TODO: Add global validation pipe (Zod or class-validator)
  // TODO: Add global exception filter
  // TODO: Add rate limiting guard

  const port = process.env['PORT'] ?? 3101;
  await app.listen(port);
  log.info({ port }, 'COD Verification backend started');
}

void bootstrap();
