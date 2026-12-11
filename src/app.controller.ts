import { Controller, Get, ParseIntPipe, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { AppService } from './app.service.js';
import { EmojiValidationPipe } from './common/emoji-validation/emoji-validation.pipe.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getEmoji(
    @Req() request: Request,
    @Query('index', new ParseIntPipe({ optional: true }), EmojiValidationPipe)
    index?: number,
  ): { emoji: string; browser: string | string[] } {
    console.log(`index value from query param: ${index}`);
    return {
      emoji: this.appService.getEmoji(index),
      browser: request.headers.browser ?? 'unknown',
    };
  }
}
