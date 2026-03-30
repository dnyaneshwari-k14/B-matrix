const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  period: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon: {
    type: String, // We'll store the icon name
    required: true,
  },
  features: [{
    type: String,
  }],
  popular: {
    type: Boolean,
    default: false,
  },
  cta: {
    type: String,
    required: true,
  },
  variant: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('Package', packageSchema);