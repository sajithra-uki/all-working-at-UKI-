const express = require('express');
const router = express.Router();
const foodsController = require('../controllers/foodsController');

router.get('/', foodsController.getAllFoods);
router.post('/', foodsController.addFood);

module.exports = router;
