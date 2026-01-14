const { Kafka } = require('kafkajs');
const config = require('../config');

const kafka = new Kafka({
  clientId: config.kafka.clientId,
  brokers: config.kafka.brokers
});

module.exports = {
  producer: kafka.producer(),
  consumer: kafka.consumer({ groupId: config.kafka.groupId })
};
