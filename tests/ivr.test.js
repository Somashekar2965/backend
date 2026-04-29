const request = require('supertest');
const app = require('../server');

describe('IVR Routes', () => {
  test('should handle voice call', async () => {
    const res = await request(app)
      .post('/webhooks/twilio/voice')
      .send({ From: '+919876543210' })
      .expect(200);
    
    expect(res.text).toContain('text/xml');
  });
});