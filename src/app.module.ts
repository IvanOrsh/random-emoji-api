import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AllExceptionsFilter } from './common/all-exceptions/all-exceptions.filter.js';
import { AuthGuard } from './common/auth/auth.guard.js';
import { BrowserInterceptor } from './common/browser/browser.interceptor.js';
import { LoggerMiddleware } from './common/logger/logger.middleware.js';
import { TransformResponseInterceptor } from './common/transform-response/transform-response.interceptor.js';
import { LoggerService } from './logger.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // available everywhere, no re-importing
      // .env is loaded if it exists;
      // on Railway/CI it doesn't
      // real environment variables are used instead
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    LoggerService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: BrowserInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
