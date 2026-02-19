const Meal = require('../models/Meal');

exports.getUserMeals = async (req, res) => {
  try {
    const meals = await Meal.find({ user: req.params.userId });
    res.json(meals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addMeal = async (req, res) => {
  try {
    const meal = new Meal(req.body);
    await meal.save();
    res.json(meal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
