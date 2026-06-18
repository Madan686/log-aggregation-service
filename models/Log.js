const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  service: { type: String, required: true },
  level: { type: String, required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  metadata: { type: Object }
});

LogSchema.index({ service: 1, level: 1, timestamp: -1 });

module.exports = mongoose.model('Log', LogSchema);
