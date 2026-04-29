const request = require('supertest');
const app = require('../server');
const { db } = require('../firebaseAdmin');

describe('Report API', () => {
  const testCommunityId = 'test-report-community';
  let testUserToken;

  beforeAll(async () => {
    // Create test community
    await db.collection('communities').doc(testCommunityId).set({
      name: 'Test Community',
      members: 5
    });

    // Mock auth token (in real tests, use proper JWT)
    testUserToken = 'Bearer test-jwt-token-for-testing';
  });

  afterAll(async () => {
    await db.collection('communities').doc(testCommunityId).delete();
    await db.collection('reports').where('communityId', '==', testCommunityId).get()
      .then(snapshot => {
        const batch = db.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        return batch.commit();
      });
  });

  describe('POST /api/reports', () => {
    test('should create water report', async () => {
      const res = await request(app)
        .post('/api/reports')
        .set('Authorization', testUserToken)
        .send({
          resourceType: 'water',
          quantity: 25,
          communityId: testCommunityId
        })
        .expect(201);
      
      expect(res.body.success).toBe(true);
      expect(res.body.report.resourceType).toBe('water');
      expect(res.body.report.quantity).toBe(25);
    });

    test('should reject invalid resource type', async () => {
      const res = await request(app)
        .post('/api/reports')
        .set('Authorization', testUserToken)
        .send({
          resourceType: 'invalid',
          quantity: 10,
          communityId: testCommunityId
        })
        .expect(400);
      
      expect(res.body.error).toBeDefined();
    });
  });

  describe('GET /api/reports/:communityId', () => {
    test('should get community reports', async () => {
      const res = await request(app)
        .get(`/api/reports/${testCommunityId}`)
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.reports)).toBe(true);
    });
  });

  describe('Rate Limiting', () => {
    test('should respect rate limits', async () => {
      const requests = [];
      for (let i = 0; i < 110; i++) {
        requests.push(
          request(app)
            .post('/api/reports')
            .set('Authorization', testUserToken)
            .send({ resourceType: 'water', quantity: 10, communityId: testCommunityId })
        );
      }
      
      const responses = await Promise.all(requests);
      const rateLimited = responses.filter(r => r.status === 429);
      expect(rateLimited.length).toBeGreaterThan(10);
    });
  });
});