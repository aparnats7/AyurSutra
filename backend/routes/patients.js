const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/profile', verifyToken, checkRole('patient'), patientController.getPatientProfile);
router.put('/profile', verifyToken, checkRole('patient'), patientController.updatePatientProfile);

module.exports = router;
