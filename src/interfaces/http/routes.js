const router = require('express').Router();
const { ActivityModel } = require('../../application/processActivity');
const { producer } = require('../../infrastructure/kafka');
const config = require('../../config');


router.post('/produce', async (req, res) => {
  try {
    await producer.connect();
    await producer.send({
      topic: config.kafka.topic,
      messages: [{ value: JSON.stringify(req.body) }]
    });

    console.log('Produced event via API');
    res.status(202).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to produce event' });
  }
});


router.get('/logs', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || '1'));
  const limit = Math.min(100, parseInt(req.query.limit || '10'));
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.userId) {
    filter.userId = req.query.userId;
  }

  if (req.query.activityType) {
    filter.activityType = req.query.activityType;
  }

  const total = await ActivityModel.countDocuments(filter);
  const data = await ActivityModel
    .find(filter)
    .sort({ timestamp: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    total,
    page,
    limit,
    data
  });
});


router.get('/health', (req, res) => {
  res.json({
    app: 'ok'
  });
});

module.exports = router;
