import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter
  implements ExceptionFilter {
  catch(
    exception: any,
    host: ArgumentsHost,
  ) {
    const ctx = host.switchToHttp();

    const request = ctx.getRequest();

    const response = ctx.getResponse();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    console.error('\x1b[31m%s\x1b[0m', {
      type: 'ERROR',

      method: request.method,

      endpoint: request.originalUrl,

      status,

      message: exception.message,

      stack: exception.stack,

      body: request.body,

      query: request.query,

      ip: request.ip,

      timestamp: new Date(),
    });

    response.status(status).json({
      statusCode: status,

      message: exception.message,
    });
  }
}