const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviewHistory,
  getReviewById,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');
const { reviewLimiter } = require('../middleware/rateLimiter');
const { validateReviewRequest } = require('../validators/reviewValidator');

router.use(protect); // All review routes require JWT auth

router.post('/', reviewLimiter, validateReviewRequest, createReview);
router.get('/history', getReviewHistory);
router.get('/:id', getReviewById);
router.delete('/:id', deleteReview);

module.exports = router;
