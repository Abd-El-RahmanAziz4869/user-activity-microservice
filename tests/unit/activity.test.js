const UserActivity = require('../../src/domain/activity');

test('valid activity type', () => {
  const a = new UserActivity({
    eventId: '1',
    userId: 'u',
    activityType: 'click',
    timestamp: 1
  });

  expect(a.isValidType()).toBe(true);
});

test('invalid activity type', () => {
  const a = new UserActivity({
    eventId: '2',
    userId: 'u',
    activityType: 'bad',
    timestamp: 1
  });

  expect(a.isValidType()).toBe(false);
});
