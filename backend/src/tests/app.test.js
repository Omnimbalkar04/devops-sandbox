import request from 'supertest';
import { beforeEach, describe, it, expect } from '@jest/globals';
import { createApp } from '../app.js';


let app;

beforeEach(() => {
  app = createApp();
});

describe('Backend API Endpoints', () => {
  // it('GET /api/health should return 200 OK', async () => {
  //   const res = await request(app).get('/api/health');
  //   expect(res.statusCode).toEqual(200);
  //   expect(res.body.status).toBe('OK');
  // });

  it('GET /api/health should return 200 OK', async () => {
  const res = await request(app).get('/api/health');

  expect(res.statusCode).toEqual(200);
  expect(res.body.status).toBe('OK');

  // Intentional failure for CI experiment
  expect(res.statusCode).toEqual(500);
});

  it('GET /api/tasks should return a list of tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
   expect(res.body).toHaveLength(2);
  });

  it('POST /api/tasks should create a new task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Master CI/CD' });
    expect(res.statusCode).toEqual(201);
    expect(res.body.title).toBe('Master CI/CD');
  });

  it('POST /api/tasks should return 400 if title is missing', async () => {
  const res = await request(app)
    .post('/api/tasks')
    .send({});

  expect(res.statusCode).toBe(400);
  expect(res.body.error).toBe('Task title is required');
});
});
