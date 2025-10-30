const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/stats', verifyToken, checkRole('admin'), adminController.getDashboardStats);
router.get('/users', verifyToken, checkRole('admin'), adminController.getAllUsers);
router.patch('/users/:id', verifyToken, checkRole('admin'), adminController.updateUser);
router.delete('/users/:id', verifyToken, checkRole('admin'), adminController.deleteUser);

module.exports = router;
