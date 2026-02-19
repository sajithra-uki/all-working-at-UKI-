const mongoose = require('mongoose');

const MealSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  mealName: String,
  calories: Number,
  ingredients: [String],
});

module.exports = mongoose.model('Meal', MealSchema);
