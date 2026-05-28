import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('whatsapp-commerce-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3107;
  await app.listen(port);
  log.info({ port }, 'WhatsApp Commerce Automation backend started');
}

void bootstrap();
