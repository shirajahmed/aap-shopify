import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('bundle-suggestion-ai-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3105;
  await app.listen(port);
  log.info({ port }, 'Simple Bundle Suggestion AI backend started');
}

void bootstrap();
