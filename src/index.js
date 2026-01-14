const config = require('./config');
const { connectMongo } = require('./infrastructure/mongo');
const { createServer } = require('./interfaces/http/server');
const { runConsumer } = require('./consumer/consumer');

async function start() {
  await connectMongo();

  const app = createServer();

  app.listen(config.port, '0.0.0.0', () => {
    console.log(` Server running on port ${config.port}`);
  });

  runConsumer().catch(err => {
    console.error('Kafka consumer crashed ', err);
  });
}

start();
