import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('performance-doctor-app-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? 3109;
  await app.listen(port);
  log.info({ port }, 'Smart Theme/App Performance Doctor backend started');
}

void bootstrap();
