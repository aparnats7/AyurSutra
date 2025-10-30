const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true
  },
  expiryDate: {
    type: Date
  },
  category: {
    type: String,
    enum: ['Herbs', 'Oils', 'Equipment', 'Supplements', 'Other']
  },
  minStockLevel: {
    type: Number,
    default: 5
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Inventory', inventorySchema);
