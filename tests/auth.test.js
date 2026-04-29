const request = require('supertest');
const app = require('../server');

describe('Auth API', () => {
  test('should register user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ phoneNumber: '9876543210', name: 'Test User', communityId: 'demo' })
      .expect(201);
    
    expect(res.body.success).toBe(true);
  });
});