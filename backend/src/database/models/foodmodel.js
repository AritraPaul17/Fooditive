const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const foodSchema = new Schema({
  name: {
    type: String,
    required: true,
    text: true // for text search
  },
  description: {
    type: String,
    text: true
  },
  price: {
    type: Number,
    required: true
  },
  imageUrl: {
    type: String
  },
  category: {
    type: String, // e.g., "Main Course", "Dessert", "Beverage"
    index: true
  },
  isVeg: {
    type: Boolean,
    default: false
  },
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Food = mongoose.model('food',foodSchema);
module.exports = Food;