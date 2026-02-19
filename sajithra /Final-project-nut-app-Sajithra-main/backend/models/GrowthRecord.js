const mongoose = require('mongoose');

const GrowthRecordSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  weight: Number,
  height: Number,
  bmi: Number,
});

module.exports = mongoose.model('GrowthRecord', GrowthRecordSchema);
