const UserActivity = require('../domain/activity');
const schema = require('../schemas/activitySchema');
const { mongoose } = require('../infrastructure/mongo');


const activitySchema = new mongoose.Schema(
  {
    eventId: { type: String, unique: true },
    userId: String,
    activityType: String,
    payload: Object,
    timestamp: Number,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: 'processed_activity_logs'
  }
);


activitySchema.index({ userId: 1, timestamp: -1 });
activitySchema.index({ activityType: 1 });


activitySchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 7 }
);

const ActivityModel = mongoose.model('ProcessedActivity', activitySchema);

async function processEvent(rawEvent) {
 
  const { error, value } = schema.validate(rawEvent);
  if (error) {
    console.log('Validation error:', error.message);
    throw error;
  }

  const activity = new UserActivity(value);

  
  if (!activity.isValidType()) {
    activity.activityType = 'unknown';
  }

  try {
    return await ActivityModel.create(activity);
  } catch (err) {
    
    if (err.code === 11000) {
      console.log('Duplicate event detected:', activity.eventId);
      return ActivityModel.findOne({ eventId: activity.eventId });
    }
    throw err;
  }
}

module.exports = {
  processEvent,
  ActivityModel
};
