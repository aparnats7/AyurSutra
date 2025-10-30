const express = require('express');
const router = express.Router();
const therapyController = require('../controllers/therapyController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/types', therapyController.getTherapyTypes);
router.post('/', verifyToken, checkRole('patient'), therapyController.createTherapySession);
router.get('/patient', verifyToken, checkRole('patient'), therapyController.getPatientSessions);
router.get('/therapist', verifyToken, checkRole('therapist'), therapyController.getTherapistSessions);
router.get('/all', verifyToken, checkRole('doctor', 'admin'), therapyController.getAllSessions);
router.patch('/:id', verifyToken, checkRole('therapist', 'doctor', 'admin'), therapyController.updateSessionStatus);

module.exports = router;
