const express = require('express');
const router = express.Router();
const mealsController = require('../controllers/mealsController');

router.get('/:userId', mealsController.getUserMeals);
router.post('/', mealsController.addMeal);

module.exports = router;
