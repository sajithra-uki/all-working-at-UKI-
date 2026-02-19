const GrowthRecord = require('../models/GrowthRecord');

exports.getUserGrowth = async (req, res) => {
  try {
    const records = await GrowthRecord.find({ user: req.params.userId });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addGrowthRecord = async (req, res) => {
  try {
    const record = new GrowthRecord(req.body);
    await record.save();
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
