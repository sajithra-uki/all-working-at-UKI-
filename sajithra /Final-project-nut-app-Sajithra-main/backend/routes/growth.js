const express = require('express');
const router = express.Router();
const growthController = require('../controllers/growthController');

router.get('/:userId', growthController.getUserGrowth);
router.post('/', growthController.addGrowthRecord);

module.exports = router;
