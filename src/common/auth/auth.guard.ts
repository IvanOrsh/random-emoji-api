import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import type { Request } from 'express';
import type { Observable } from 'rxjs';
import { LoggerService } from '../../logger.service.js';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly logger: LoggerService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // console.log(`Guard: checking authentication`);
    this.logger.info('Checking auth');

    // throw new UnauthorizedException();

    const req: Request = context.switchToHttp().getRequest();
    // const apiKey = req.headers['x-api-key'];
    const apiKey = req.header('x-api-key');
    console.log(`apiKey: ${apiKey}`);
    // return apiKey === process.env.API_KEY;
    return apiKey === 'my-secret-key';
  }
}
