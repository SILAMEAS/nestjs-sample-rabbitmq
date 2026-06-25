import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import "dotenv/config";
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/logger/http-exception/http-exception.filter';
import { LoggerInterceptor } from './common/logger/logger/logger.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.useGlobalInterceptors(
    new LoggerInterceptor(),
  );
  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE'
  });
  const port = <string>configService.get<string>('PORT');
  await app.listen(port);
  Logger.log(`[MAIN]: http://localhost:${port}`);

}
bootstrap();
