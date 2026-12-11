import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  emojis = [
    '😀',
    '😂',
    '😍',
    '😎',
    '🤔',
    '😇',
    '😜',
    '😋',
    '😏',
    '😅',
    '😆',
    '😌',
  ];
  // return a random emoji
  getEmoji(index?: number): string {
    console.log(`Route handler`);
    const emojis = this.getEmojis();
    const idx = index ?? Math.floor(Math.random() * emojis.length);
    return emojis[idx];
  }

  getEmojis() {
    return this.emojis;
  }

  count() {
    return this.emojis.length;
  }
}
