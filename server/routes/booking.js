const express = require('express');
const router = express.Router();
const {
    bookEvent,
    confirmBooking,
    getMyBookings,
    cancelBooking,
    sendBookingOTP,
    processFakePayment
} = require('../controllers/bookingController.js');
const { protect, admin } = require('../middleware/auth.js');

router.post('/send-otp', protect, sendBookingOTP);
router.post('/fake-payment', protect, processFakePayment);
router.post('/', protect, bookEvent);
router.put('/:id/confirm', protect, admin, confirmBooking);
router.get('/my', protect, getMyBookings);
router.delete('/:id', protect, cancelBooking);

module.exports = router;