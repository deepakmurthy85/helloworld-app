import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../src/app.js';

describe('GET /', () => {
  it('returns 200 with Hello, World! in an h1', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('<h1>Hello, World!</h1>');
  });
});

describe('GET /health', () => {
  it('returns { status: ok }', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
