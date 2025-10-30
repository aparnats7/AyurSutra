const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/', verifyToken, checkRole('admin', 'doctor', 'therapist'), inventoryController.getAllItems);
router.get('/low-stock', verifyToken, checkRole('admin'), inventoryController.getLowStockItems);
router.post('/', verifyToken, checkRole('admin'), inventoryController.createItem);
router.patch('/:id', verifyToken, checkRole('admin'), inventoryController.updateItem);
router.delete('/:id', verifyToken, checkRole('admin'), inventoryController.deleteItem);

module.exports = router;
