const request = require('supertest');
const app = require('../server');
const { db } = require('../firebaseAdmin');

describe('Community API', () => {
  const communityId = 'test-community';

  beforeAll(async () => {
    // Seed test community
    await db.collection('communities').doc(communityId).set({
      name: 'Test Community',
      members: 10,
      waterTotal: 500,
      totalReports: 25
    });
  });

  afterAll(async () => {
    await db.collection('communities').doc(communityId).delete();
  });

  describe('GET /api/community/:id', () => {
    test('should return community stats', async () => {
      const res = await request(app)
        .get(`/api/community/${communityId}`)
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.stats.name).toBe('Test Community');
      expect(res.body.stats.waterTotal).toBe(500);
    });
  });

  describe('GET /api/community/leaderboard/:id', () => {
    test('should return leaderboard', async () => {
      const res = await request(app)
        .get(`/api/community/leaderboard/${communityId}`)
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.leaderboard)).toBe(true);
    });
  });

  describe('POST /api/community/:id/nudge', () => {
    test('should send community nudge', async () => {
      const res = await request(app)
        .post(`/api/community/${communityId}/nudge`)
        .send({ message: 'Test nudge' })
        .expect(200);
      
      expect(res.body.success).toBe(true);
    });
  });
});