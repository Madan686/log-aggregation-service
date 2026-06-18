const express = require('express');
const Log = require('../models/Log');

const router = express.Router();

/**
 * POST /logs
 * Ingest a log
 */
router.post('/', async (req, res) => {
  try {
    const log = new Log(req.body);
    await log.save();
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * GET /logs
 * Filter logs by service, level, time range
 */
router.get('/', async (req, res) => {
  const { service, level, from, to, limit = 100 } = req.query;

  const query = {};

  if (service) query.service = service;
  if (level) query.level = level;

  if (from || to) {
    query.timestamp = {};
    if (from) query.timestamp.$gte = new Date(from);
    if (to) query.timestamp.$lte = new Date(to);
  }

  const logs = await Log.find(query)
    .sort({ timestamp: -1 })
    .limit(Number(limit));

  res.json(logs);
});

module.exports = router;
