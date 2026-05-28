import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('abandoned-cart-recovery-lite-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3111;
  await app.listen(port);
  log.info({ port }, 'Lightweight Cart Recovery backend started');
}

void bootstrap();
