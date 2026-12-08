
const Review = require('../models/Review');
const Booking = require('../models/Bookings');
const Event = require('../models/Event');

// Check whether user is eligible to review
const canUserReview = async (userId, eventId) => {
    const booking = await Booking.findOne({
        userId,
        eventId,
        status: 'confirmed'
    });

    if (!booking) return false;

    // Paid bookings must have successful payment
    if (booking.amount > 0 && booking.paymentStatus !== 'paid') {
        return false;
    }

    return true;
};

// Add review
exports.createReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const { eventId } = req.params;
        const userId = req.user.id;

        if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        if (!comment || comment.trim().length < 3) {
            return res.status(400).json({ message: 'Please write at least 3 characters' });
        }

        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const eligible = await canUserReview(userId, eventId);
        if (!eligible) {
            return res.status(403).json({
                message: 'Only users with a confirmed booking can review this event'
            });
        }

        const existingReview = await Review.findOne({ userId, eventId });
        if (existingReview) {
            return res.status(400).json({
                message: 'You have already reviewed this event'
            });
        }

        const review = await Review.create({
            userId,
            eventId,
            rating: Number(rating),
            comment: comment.trim()
        });

        await review.populate('userId', 'name');

        res.status(201).json({
            message: 'Review submitted successfully',
            review
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'You have already reviewed this event'
            });
        }

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// Get all reviews for an event
exports.getEventReviews = async (req, res) => {
    try {
        const { eventId } = req.params;

        const reviews = await Review.find({ eventId })
            .populate('userId', 'name')
            .sort({ createdAt: -1 });

        const totalReviews = reviews.length;
        const averageRating = totalReviews
            ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
            : 0;

        res.json({
            reviews,
            totalReviews,
            averageRating: Number(averageRating.toFixed(1))
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// Update own review
exports.updateReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        if (!comment || comment.trim().length < 3) {
            return res.status(400).json({ message: 'Please write at least 3 characters' });
        }

        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        review.rating = Number(rating);
        review.comment = comment.trim();

        await review.save();
        await review.populate('userId', 'name');

        res.json({
            message: 'Review updated successfully',
            review
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// Delete own review (or admin)
exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await review.deleteOne();

        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};
