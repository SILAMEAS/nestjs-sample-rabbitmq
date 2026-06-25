import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { LoggerInterceptor } from './common/logger/logger/logger.interceptor';
import { HttpExceptionFilter } from './common/logger/http-exception/http-exception.filter';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(
    new LoggerInterceptor(),
  );
  const configService = app.get(ConfigService);
  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );
  app.enableCors();
  app.setGlobalPrefix('api');
  const port = <string>configService.get<string>('PORT');
  await app.listen(port);

  Logger.log(`[ADMIN] : running on http://localhost:${port}`);
}
bootstrap();
