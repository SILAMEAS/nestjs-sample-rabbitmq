import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

import { Observable } from 'rxjs';

import { tap } from 'rxjs/operators';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {

    const request = context.switchToHttp().getRequest();

    const response = context.switchToHttp().getResponse();

    const start = Date.now();

    const {
      method,
      originalUrl,
      body,
      query,
      ip,
      headers,
    } = request;

    return next.handle().pipe(
      tap(() => {

        const duration = Date.now() - start;

        console.log({
          type: 'SUCCESS',

          method,

          endpoint: originalUrl,

          status: response.statusCode,

          duration: `${duration}ms`,

          body,

          query,

          ip,

          userAgent: headers['user-agent'],
        });
      }),
    );
  }
}