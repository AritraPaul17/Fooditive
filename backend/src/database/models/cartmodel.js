const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const cartSchema = new Schema({
  customer: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
    unique: true // Each user has one active cart
  },
  items: [
    {
      _id: false,
      foodItem: {
        type:  mongoose.Schema.Types.ObjectId,
        ref: 'food',
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1
      },
      price: {
        type: Number,
        required: true
      },
      
    }
  ],
  totalPrice: {
    type: Number,
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const Cart = mongoose.model('cart',cartSchema);
module.exports = Cart;