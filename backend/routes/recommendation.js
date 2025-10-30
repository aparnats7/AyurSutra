const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/', verifyToken, checkRole('patient'), recommendationController.getUserRecommendations);
router.get('/latest', verifyToken, checkRole('patient'), recommendationController.getLatestRecommendation);

module.exports = router;
