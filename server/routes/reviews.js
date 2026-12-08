
const express = require('express');
const router = express.Router();

const {
    createReview,
    getEventReviews,
    updateReview,
    deleteReview
} = require('../controllers/reviewController');

const { protect } = require('../middleware/auth');

router.get('/:eventId', getEventReviews);
router.post('/:eventId', protect, createReview);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
