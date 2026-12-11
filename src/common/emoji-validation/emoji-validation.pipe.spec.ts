import { type ArgumentMetadata, BadRequestException } from '@nestjs/common';
import type { AppService } from '../../app.service.js';
import { EmojiValidationPipe } from './emoji-validation.pipe.js';

const meta: ArgumentMetadata = {
  data: 'index',
  type: 'query',
  metatype: Number,
};

function makePipe(length: number) {
  const items = { count: vi.fn().mockResolvedValue(length) };
  return {
    pipe: new EmojiValidationPipe(items as unknown as AppService),
    items,
  };
}

describe('EmojiValidationPipe', () => {
  it('should be defined', () => {
    const { pipe } = makePipe(5);
    expect(pipe).toBeDefined();
  });

  describe('accepts', () => {
    it.each([
      { name: 'first index', length: 5, input: 0 },
      { name: 'middle index', length: 5, input: 2 },
      { name: 'last index', length: 5, input: 4 },
      { name: 'single element', length: 1, input: 0 },
    ])('$name (index=$input, length=$length)', async ({ length, input }) => {
      const { pipe } = makePipe(length);
      await expect(pipe.transform(input, meta)).resolves.toBe(input);
    });
  });

  describe('rejects', () => {
    it.each([
      { name: 'negative', length: 5, input: -1 },
      { name: 'equal to length', length: 5, input: 5 },
      { name: 'far beyond length', length: 5, input: 999 },
      { name: 'non-integer', length: 5, input: 1.5 },
      { name: 'NaN', length: 5, input: Number.NaN },
      { name: 'any index, empty array', length: 0, input: 0 },
    ])('$name (index=$input, length=$length)', async ({ length, input }) => {
      const { pipe } = makePipe(length);
      await expect(pipe.transform(input, meta)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('puts the param name and range in the message', async () => {
      const { pipe } = makePipe(3);
      await expect(pipe.transform(7, meta)).rejects.toThrow(
        /index must be an integer in \[0, 2\)/,
      );
    });
  });

  describe('optional', () => {
    it.each([
      { name: 'undefined', input: undefined },
      { name: 'null', input: null },
    ])(
      'passes $name through without querying the service',
      async ({ input }) => {
        const { pipe, items } = makePipe(5);
        await expect(pipe.transform(input as any, meta)).resolves.toBe(input);
        expect(items.count).not.toHaveBeenCalled();
      },
    );
  });
});
