const mongoose = require('mongoose');

const FoodRecommendationSchema = new mongoose.Schema({
  name: String,
  description: String,
  calories: Number,
  category: String,
});

module.exports = mongoose.model('FoodRecommendation', FoodRecommendationSchema);
