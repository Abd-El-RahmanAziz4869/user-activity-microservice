const axios = require('axios');

describe('Integration flow test', () => {
  it('should produce event and fetch logs', async () => {
    const baseUrl = 'http://127.0.0.1:5050';

    // produce event
    await axios.post(`${baseUrl}/api/produce`, {
      eventId: 'test-event-123',
      userId: 'test-user',
      activityType: 'click',
      timestamp: Date.now()
    });

    // wait a bit for Kafka consumer
    await new Promise(res => setTimeout(res, 1500));

    // fetch logs
    const response = await axios.get(`${baseUrl}/api/logs`);

    expect(response.data.total).toBeGreaterThan(0);
  });
});
