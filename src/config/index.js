require('dotenv').config();

console.log('CONFIG PORT =>', process.env.PORT); 

module.exports = {
  port: Number(process.env.PORT) || 5050,

  mongoUri: process.env.MONGO_URI,

  kafka: {
    brokers: process.env.KAFKA_BROKERS.split(','),
    clientId: process.env.KAFKA_CLIENT_ID,
    topic: process.env.KAFKA_TOPIC,
    dlqTopic: process.env.KAFKA_DLQ_TOPIC,
    groupId: process.env.KAFKA_CONSUMER_GROUP
  }
};
