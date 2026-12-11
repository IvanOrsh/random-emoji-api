import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';
import type { Observable } from 'rxjs';

@Injectable()
export class BrowserInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request: Request = context.switchToHttp().getRequest();
    const userAgent = request.header('user-agent') ?? 'unknown';

    request.headers.browser = userAgent;

    console.log(
      `Interceptor: manipulating request headers: ${request.headers.browser}`,
    );

    console.log(`User-Agent: ${userAgent}`);
    return next.handle();
  }
}
