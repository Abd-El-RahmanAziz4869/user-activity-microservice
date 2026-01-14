const { consumer, producer } = require('../infrastructure/kafka');
const { processEvent } = require('../application/processActivity');
const config = require('../config');

async function runConsumer() {
  await producer.connect();
  await consumer.connect();
  await consumer.subscribe({ topic: config.kafka.topic });

  console.log('Consumer running...');

  await consumer.run({
    eachMessage: async ({ message }) => {
      const raw = message.value.toString();

      try {
        const data = JSON.parse(raw);
        await processEvent(data);
      } catch (err) {
        console.error('Failed message, sending to DLQ');
        await producer.send({
          topic: config.kafka.dlqTopic,
          messages: [{ value: raw }]
        });
      }
    }
  });
}

module.exports = { runConsumer };
