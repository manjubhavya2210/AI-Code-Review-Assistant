const express = require('express');
const router = express.Router();
const {
  getProfileStats,
  updateProfile,
  updateSettings,
  clearReviewHistory,
  exportReviews,
  deleteAccount,
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

router.use(protect); // All routes require authentication

router.get('/', getProfileStats);
router.put('/update', updateProfile);
router.put('/settings', updateSettings);
router.delete('/clear-history', clearReviewHistory);
router.get('/export', exportReviews);
router.delete('/delete-account', deleteAccount);

module.exports = router;
