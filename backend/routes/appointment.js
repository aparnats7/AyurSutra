const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/doctors', verifyToken, appointmentController.getDoctors);
router.post('/', verifyToken, checkRole('patient'), appointmentController.createAppointment);
router.get('/user', verifyToken, checkRole('patient'), appointmentController.getUserAppointments);
router.get('/doctor', verifyToken, checkRole('doctor'), appointmentController.getDoctorAppointments);
router.patch('/:id', verifyToken, checkRole('doctor', 'admin'), appointmentController.updateAppointmentStatus);

module.exports = router;
