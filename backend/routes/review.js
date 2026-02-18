const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const reviewController = require('../controllers/reviewController');

router.post(
  '/',
  verifyToken,
  checkRole('patient'),
  reviewController.createReview
);

router.get(
  '/:practitionerId',
  reviewController.getPractitionerReviews
);

router.get(
  '/my-reviews',
  verifyToken,
  checkRole('patient'),
  reviewController.getMyReviews
);

module.exports = router;
