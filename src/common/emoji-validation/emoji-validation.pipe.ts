import {
  type ArgumentMetadata,
  BadRequestException,
  Injectable,
  type PipeTransform,
} from '@nestjs/common';
import { AppService } from '../../app.service.js';

@Injectable()
export class EmojiValidationPipe
  implements PipeTransform<number | undefined, Promise<number | undefined>>
{
  constructor(private readonly emojis: AppService) {}

  async transform(value: number | undefined, { data }: ArgumentMetadata) {
    if (value === undefined || value === null) return value;

    const length = await this.emojis.count();

    // value out of range
    if (!Number.isInteger(value) || value < 0 || value >= length) {
      throw new BadRequestException(
        `${data} must be an integer in [0, ${length - 1})`,
      );
    }

    console.log(`Pipe: validation passed`);

    return value;
  }
}
