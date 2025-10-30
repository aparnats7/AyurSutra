const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/', verifyToken, checkRole('patient'), assessmentController.createAssessment);
router.get('/', verifyToken, checkRole('patient'), assessmentController.getUserAssessments);
router.get('/latest', verifyToken, checkRole('patient'), assessmentController.getLatestAssessment);

module.exports = router;
