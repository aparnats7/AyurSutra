const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/', verifyToken, checkRole('patient'), feedbackController.createFeedback);
router.get('/all', verifyToken, checkRole('doctor', 'admin'), feedbackController.getAllFeedback);
router.get('/patient', verifyToken, checkRole('patient'), feedbackController.getPatientFeedback);

module.exports = router;
