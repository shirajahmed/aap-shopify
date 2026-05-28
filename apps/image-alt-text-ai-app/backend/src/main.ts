import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('image-alt-text-ai-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3112;
  await app.listen(port);
  log.info({ port }, 'AI Image ALT Text Optimizer backend started');
}

void bootstrap();
