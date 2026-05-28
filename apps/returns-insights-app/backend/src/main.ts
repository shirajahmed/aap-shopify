import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('returns-insights-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3104;
  await app.listen(port);
  log.info({ port }, 'Returns & Refund Insights backend started');
}

void bootstrap();
