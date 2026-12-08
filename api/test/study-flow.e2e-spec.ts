import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

describe('Study flow (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const email = `e2e-${Date.now()}@example.com`;
  const password = 'password123';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
    prisma = app.get(PrismaService);
  }, 30000);

  afterAll(async () => {
    await prisma?.resource.deleteMany({ where: { author: { email } } });
    await prisma?.user.deleteMany({ where: { email } });
    await app?.close();
  });

  it('blocks the reading list without a token', async () => {
    await request(app.getHttpServer()).get('/reading-list').expect(401);
  });

  it('registers, logs in, adds and saves a resource', async () => {
    const server = app.getHttpServer();

    await request(server)
      .post('/auth/register')
      .send({ name: 'E2E', email, password })
      .expect(201);

    const login = await request(server)
      .post('/auth/login')
      .send({ email, password })
      .expect(200);
    const auth = `Bearer ${login.body.accessToken}`;

    const resource = await request(server)
      .post('/resources')
      .set('Authorization', auth)
      .send({
        title: 'Test resource',
        url: 'https://example.com',
        topic: 'testing',
        description: 'Temporary',
      })
      .expect(201);

    await request(server)
      .post(`/reading-list/${resource.body.id}`)
      .set('Authorization', auth)
      .expect(201);

    const list = await request(server)
      .get('/reading-list')
      .set('Authorization', auth)
      .expect(200);
    expect(list.body).toHaveLength(1);
  }, 30000);
});