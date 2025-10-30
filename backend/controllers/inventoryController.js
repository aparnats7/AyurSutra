const Inventory = require('../models/Inventory');

// Get all inventory items
exports.getAllItems = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};

    const items = await Inventory.find(query).sort({ itemName: 1 });
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get low stock items
exports.getLowStockItems = async (req, res) => {
  try {
    const items = await Inventory.find({
      $expr: { $lte: ['$quantity', '$minStockLevel'] }
    });
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create inventory item
exports.createItem = async (req, res) => {
  try {
    const { itemName, quantity, unit, expiryDate, category, minStockLevel } = req.body;

    const item = await Inventory.create({
      itemName,
      quantity,
      unit,
      expiryDate,
      category,
      minStockLevel
    });

    res.status(201).json({
      message: 'Item added successfully',
      item
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update inventory item
exports.updateItem = async (req, res) => {
  try {
    const { itemName, quantity, unit, expiryDate, category, minStockLevel } = req.body;

    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      { itemName, quantity, unit, expiryDate, category, minStockLevel },
      { new: true }
    );

    res.json({
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete inventory item
exports.deleteItem = async (req, res) => {
  try {
    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
