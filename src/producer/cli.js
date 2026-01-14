const { producer } = require('../infrastructure/kafka');
const config = require('../config');
const { v4: uuid } = require('uuid');

async function produce() {
  await producer.connect();

  const event = {
    eventId: uuid(),
    userId: 'local-user',
    activityType: 'click',
    timestamp: Date.now()
  };

  await producer.send({
    topic: config.kafka.topic,
    messages: [{ value: JSON.stringify(event) }]
  });

  console.log('Produced event:', event);
  await producer.disconnect();
}

produce();
