const Joi = require('joi');

module.exports = Joi.object({
  eventId: Joi.string().required(),
  userId: Joi.string().required(),
  activityType: Joi.string().required(),
  timestamp: Joi.number().required(),
  payload: Joi.object().optional()
});
