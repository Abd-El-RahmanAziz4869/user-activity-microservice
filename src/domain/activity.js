class UserActivity {
  constructor(data) {
    this.eventId = data.eventId;
    this.userId = data.userId;
    this.activityType = data.activityType;
    this.payload = data.payload || {};
    this.timestamp = data.timestamp;
    this.createdAt = new Date();
  }

  isValidType() {
    const allowed = ['click', 'view', 'login', 'logout', 'purchase'];
    return allowed.includes(this.activityType);
  }
}

module.exports = UserActivity;
