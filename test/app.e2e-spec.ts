import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { AppService } from './../src/app.service.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let server: App;
  let appService: AppService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    appService = app.get<AppService>(AppService);
    server = app.getHttpServer();
    await app.init();
  });

  describe(`/ GET`, () => {
    // when invalid api key, return 403
    it('should return a 403 when an invalid api key is used', () => {
      return request(server).get('/').set('x-api-key', 'invalid').expect(403);
    });
    // when no api key, return 403
    it('should return a 403 when no api key is used', () => {
      return request(server).get('/').expect(403);
    });
    // / GET should return a random emoji
    it('should return a random emoji', () => {
      const emojis = appService.getEmojis();
      return request(server)
        .get('/')
        .set('x-api-key', 'my-secret-key')
        .expect(200)
        .expect(({ body }) => {
          expect(emojis).toContain(body.data.emoji);
          expect(body.data.browser).toMatch(/unknown/i);
        });
    });
    it('should return respective user agent', () => {
      return request(server)
        .get('/')
        .set('x-api-key', 'my-secret-key')
        .set('user-agent', 'test-agent')
        .expect(200)
        .expect(({ body }) => {
          expect(body.data.browser).toMatch(/test-agent/i);
        });
    });
  });

  describe('/?index', () => {
    // /?index=0 GET should return the first emoji
    it('should return emoji for valid index', () => {
      const emojis = appService.getEmojis();
      const index = 0;
      const indexedEmoji = emojis[0];
      return request(server)
        .get(`/?index=${index}`)
        .set('x-api-key', 'my-secret-key')
        .expect(200)
        .expect(({ body }) => {
          expect(body.data.emoji).toBe(indexedEmoji);
        });
    });
    // /?index=100 should return a 400
    it('should return 400 for out of range', () => {
      const outOfRange = appService.getEmojis().length;
      return request(server)
        .get(`/?index=${outOfRange}`)
        .set('x-api-key', 'my-secret-key')
        .expect(400);
    });
    // /?index=non-number should return 400
    it('should return 400 for non-number', () => {
      return request(server)
        .get('/?index=abc')
        .set('x-api-key', 'my-secret-key')
        .expect(400);
    });
  });

  afterEach(async () => {
    await app.close();
  });
});
