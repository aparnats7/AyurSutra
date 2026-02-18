const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/stats', verifyToken, checkRole('admin'), adminController.getDashboardStats);
router.get('/users', verifyToken, checkRole('admin'), adminController.getAllUsers);
router.patch('/users/:id', verifyToken, checkRole('admin'), adminController.updateUser);
router.delete('/users/:id', verifyToken, checkRole('admin'), adminController.deleteUser);
router.post('/add-admin', verifyToken, checkRole('admin'), adminController.addAdmin);
router.post('/add-practitioner', verifyToken, checkRole('admin'), adminController.addPractitioner);
router.get('/notifications', verifyToken, checkRole('admin'), adminController.getNotifications);
router.patch('/notifications/:id/read', verifyToken, checkRole('admin'), adminController.markNotificationAsRead);
router.patch('/notifications/mark-all-read', verifyToken, checkRole('admin'), adminController.markAllNotificationsAsRead);

module.exports = router;
