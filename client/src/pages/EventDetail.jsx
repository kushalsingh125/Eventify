
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaChair,
    FaMoneyBillWave,
    FaTicketAlt,
    FaArrowRight,
    FaCheckCircle,
    FaClock,
    FaBolt,
    FaStar,
    FaRegStar,
    FaEdit,
    FaTrash,
    FaTimes
} from 'react-icons/fa';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // Review states
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [reviewLoading, setReviewLoading] = useState(true);
    const [reviewError, setReviewError] = useState('');
    const [reviewMessage, setReviewMessage] = useState('');
    const [rating, setRating] = useState(5);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);
    const [editingReview, setEditingReview] = useState(null);
    const [myBookings, setMyBookings] = useState([]);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    // Fetch reviews
    const fetchReviews = async () => {
        try {
            setReviewLoading(true);

            const { data } = await api.get(`/reviews/${id}`);

            setReviews(data.reviews || []);
            setAverageRating(data.averageRating || 0);
            setTotalReviews(data.totalReviews || 0);
        } catch (err) {
            setReviewError('Unable to load reviews.');
        } finally {
            setReviewLoading(false);
        }
    };

    // Fetch user's bookings to decide review eligibility
    const fetchMyBookings = async () => {
        if (!user) {
            setMyBookings([]);
            return;
        }

        try {
            const { data } = await api.get('/bookings/my');
            setMyBookings(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Could not fetch bookings:', err);
        }
    };

    useEffect(() => {
        fetchReviews();
        fetchMyBookings();
    }, [id, user]);

    const myReview = reviews.find(
        review => review.userId?._id === user?.id ||
                  review.userId?._id === user?._id
    );

    const hasConfirmedBooking = myBookings.some(booking => {
        const bookingEventId = booking.eventId?._id || booking.eventId;

        if (String(bookingEventId) !== String(id)) return false;
        if (booking.status !== 'confirmed') return false;

        const amount = Number(booking.amount || 0);

        return amount === 0 || booking.paymentStatus === 'paid';
    });

    const canReview = Boolean(user && hasConfirmedBooking && !myReview);

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setBookingLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            const { data } = await api.post('/bookings', {
                eventId: event._id
            });

            if (event.ticketPrice > 0) {
                const bookingId = data.booking?._id || data._id;

                if (!bookingId) {
                    throw new Error('Booking ID response me nahi mili');
                }

                navigate('/checkout', {
                    state: {
                        bookingId,
                        event
                    }
                });
                return;
            }

            setSuccessMsg('Booking requested! Awaiting admin confirmation.');

            setEvent({
                ...event,
                availableSeats: event.availableSeats - 1
            });

        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message ||
                'Booking failed. Please try again.'
            );
        } finally {
            setBookingLoading(false);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate('/login');
            return;
        }

        if (comment.trim().length < 3) {
            setReviewError('Please write at least 3 characters.');
            return;
        }

        try {
            setSubmittingReview(true);
            setReviewError('');
            setReviewMessage('');

            if (editingReview) {
                await api.put(`/reviews/${editingReview._id}`, {
                    rating,
                    comment
                });

                setReviewMessage('Review updated successfully!');
            } else {
                await api.post(`/reviews/${id}`, {
                    rating,
                    comment
                });

                setReviewMessage('Review submitted successfully!');
            }

            setComment('');
            setRating(5);
            setEditingReview(null);

            await fetchReviews();
        } catch (err) {
            setReviewError(
                err.response?.data?.message ||
                'Unable to submit review. Please try again.'
            );
        } finally {
            setSubmittingReview(false);
        }
    };

    const handleEditReview = (review) => {
        setEditingReview(review);
        setRating(review.rating);
        setComment(review.comment);
        setReviewMessage('');
        setReviewError('');

        document.getElementById('review-form')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    };

    const handleDeleteReview = async (reviewId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete your review?'
        );

        if (!confirmed) return;

        try {
            await api.delete(`/reviews/${reviewId}`);

            setReviewMessage('Review deleted successfully!');
            setEditingReview(null);
            setComment('');
            setRating(5);

            await fetchReviews();
        } catch (err) {
            setReviewError(
                err.response?.data?.message ||
                'Unable to delete review.'
            );
        }
    };

    const cancelEditing = () => {
        setEditingReview(null);
        setComment('');
        setRating(5);
    };

    const renderStars = (value, size = 'text-base') => (
        <div className={`flex items-center gap-1 ${size}`}>
            {[1, 2, 3, 4, 5].map(star => (
                <FaStar
                    key={star}
                    className={
                        star <= Math.round(value)
                            ? 'text-orange-400'
                            : 'text-gray-600'
                    }
                />
            ))}
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400 font-medium">Loading event details...</p>
                </div>
            </div>
        );
    }

    if (error && !event) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4">
                <div className="text-center">
                    <FaTicketAlt className="text-red-500 text-5xl mx-auto mb-5" />
                    <h2 className="text-2xl font-black text-white mb-3">
                        Event Not Found
                    </h2>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition"
                    >
                        Back to Events
                    </button>
                </div>
            </div>
        );
    }

    if (!event) return null;

    const isSoldOut = event.availableSeats <= 0;

    const seatPercentage = event.totalSeats > 0
        ? Math.max(0, Math.min(100, (event.availableSeats / event.totalSeats) * 100))
        : 0;

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white pt-28 pb-16 px-4 sm:px-6">

            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-7">
                    <button onClick={() => navigate('/')} className="hover:text-orange-400 transition">
                        Home
                    </button>
                    <FaArrowRight className="text-[10px]" />
                    <span className="text-orange-400">Event Details</span>
                </div>

                {/* Hero Image */}
                <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[480px] rounded-3xl overflow-hidden bg-[#18181b] border border-white/10">

                    {event.image ? (
                        <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-orange-500/40 text-5xl font-black uppercase tracking-widest">
                            {event.category}
                        </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                        <span className="inline-flex items-center gap-2 bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                            <FaBolt />
                            {event.category}
                        </span>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-4xl leading-tight">
                            {event.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 mt-5 text-sm text-gray-200">
                            <span className="flex items-center gap-2">
                                <FaCalendarAlt className="text-orange-400" />
                                {new Date(event.date).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </span>

                            <span className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-orange-400" />
                                {event.location}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

                    {/* Event Description */}
                    <div className="lg:col-span-2">
                        <div className="bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-9">

                            <div className="mb-8">
                                <p className="text-orange-500 text-xs font-bold uppercase tracking-[3px] mb-3">
                                    About This Experience
                                </p>

                                <h2 className="text-2xl sm:text-3xl font-black mb-5">
                                    Event Overview
                                </h2>

                                <p className="text-gray-400 text-base leading-8 whitespace-pre-wrap">
                                    {event.description || 'No description available for this event.'}
                                </p>
                            </div>

                            <div className="border-t border-white/10 pt-7">
                                <h3 className="text-xl font-black mb-6">
                                    Event Information
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    <div className="flex items-center gap-4 bg-[#1c1c20] rounded-2xl p-5">
                                        <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl shrink-0">
                                            <FaCalendarAlt />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Event Date</p>
                                            <p className="text-white font-bold">{new Date(event.date).toLocaleDateString('en-IN')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 bg-[#1c1c20] rounded-2xl p-5">
                                        <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl shrink-0">
                                            <FaMapMarkerAlt />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Venue</p>
                                            <p className="text-white font-bold break-words">{event.location}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 bg-[#1c1c20] rounded-2xl p-5">
                                        <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl shrink-0">
                                            <FaTicketAlt />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Category</p>
                                            <p className="text-white font-bold">{event.category}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 bg-[#1c1c20] rounded-2xl p-5">
                                        <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl shrink-0">
                                            <FaChair />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Available Seats</p>
                                            <p className="text-white font-bold">{event.availableSeats} Seats</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-7 lg:sticky lg:top-28">

                            <p className="text-orange-500 text-xs font-bold tracking-[3px] uppercase mb-3">
                                Secure Your Spot
                            </p>

                            <h2 className="text-2xl font-black mb-7">
                                Booking Details
                            </h2>

                            <div className="bg-[#1c1c20] rounded-2xl p-5 mb-6">
                                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Ticket Price</p>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-black text-orange-400">
                                        {event.ticketPrice === 0 ? 'FREE' : `₹${event.ticketPrice}`}
                                    </span>
                                    {event.ticketPrice > 0 && (
                                        <span className="text-gray-500 text-sm mb-1">/ person</span>
                                    )}
                                </div>
                            </div>

                            <div className="mb-7">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-gray-400 text-sm font-semibold">Seat Availability</span>
                                    <span className={`text-sm font-bold ${
                                        isSoldOut ? 'text-red-400' :
                                        event.availableSeats < 10 ? 'text-orange-400' :
                                        'text-green-400'
                                    }`}>
                                        {isSoldOut ? 'Sold Out' : `${event.availableSeats} left`}
                                    </span>
                                </div>

                                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-orange-500 rounded-full transition-all"
                                        style={{ width: `${seatPercentage}%` }}
                                    ></div>
                                </div>

                                <p className="text-gray-600 text-xs mt-2">
                                    {event.availableSeats} out of {event.totalSeats} seats available
                                </p>
                            </div>

                            <div className="space-y-5 mb-8">

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0"><FaCalendarAlt /></div>
                                    <div>
                                        <p className="text-gray-500 text-xs font-bold uppercase">Date</p>
                                        <p className="text-white text-sm font-semibold mt-1">{new Date(event.date).toLocaleDateString('en-IN')}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0"><FaMapMarkerAlt /></div>
                                    <div className="min-w-0">
                                        <p className="text-gray-500 text-xs font-bold uppercase">Location</p>
                                        <p className="text-white text-sm font-semibold mt-1 break-words">{event.location}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0"><FaMoneyBillWave /></div>
                                    <div>
                                        <p className="text-gray-500 text-xs font-bold uppercase">Payment</p>
                                        <p className="text-white text-sm font-semibold mt-1">
                                            {event.ticketPrice === 0 ? 'No Payment Required' : 'Online Payment'}
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <button
                                onClick={handleBooking}
                                disabled={isSoldOut || bookingLoading || Boolean(successMsg)}
                                className={`w-full py-4 px-6 rounded-xl font-black text-base flex items-center justify-center gap-3 transition-all duration-300 ${
                                    isSoldOut || successMsg
                                        ? 'bg-white/10 text-gray-500 cursor-not-allowed'
                                        : 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20 hover:-translate-y-1'
                                }`}
                            >
                                {bookingLoading ? (
                                    <><FaClock className="animate-spin" />Processing...</>
                                ) : successMsg ? (
                                    <><FaCheckCircle />Request Sent</>
                                ) : isSoldOut ? (
                                    'Sold Out'
                                ) : (
                                    <><FaTicketAlt />Confirm Registration<FaArrowRight /></>
                                )}
                            </button>

                            {error && (
                                <div className="text-red-400 mt-4 text-center text-sm font-medium bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                                    {error}
                                </div>
                            )}

                            {successMsg && (
                                <div className="text-green-400 mt-4 text-center text-sm font-medium bg-green-500/10 border border-green-500/20 p-3 rounded-xl">
                                    <FaCheckCircle className="inline mr-2" />
                                    {successMsg}
                                </div>
                            )}

                            <p className="text-gray-600 text-xs text-center mt-5 leading-relaxed">
                                By registering, you agree to the event booking terms and conditions.
                            </p>
                        </div>
                    </div>
                </div>

                {/* RATINGS AND REVIEWS */}
                <section className="mt-12 bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-9">

                    <div className="mb-8">
                        <p className="text-orange-500 text-xs font-bold uppercase tracking-[3px] mb-3">
                            Community Feedback
                        </p>

                        <h2 className="text-2xl sm:text-3xl font-black">
                            Ratings & Reviews
                        </h2>

                        <p className="text-gray-500 mt-2">
                            See what people think about this experience.
                        </p>
                    </div>

                    {/* Rating Summary */}
                    <div className="bg-[#1c1c20] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
                        <div className="text-center sm:text-left">
                            <p className="text-5xl font-black text-white">
                                {averageRating.toFixed(1)}
                                <span className="text-orange-400 text-2xl">/5</span>
                            </p>
                            <div className="flex justify-center sm:justify-start mt-3">
                                {renderStars(averageRating, 'text-lg')}
                            </div>
                            <p className="text-gray-500 text-sm mt-2">
                                Based on {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
                            </p>
                        </div>

                        <div className="sm:ml-auto text-center sm:text-right">
                            <div className="text-3xl text-orange-400 mb-1">
                                <FaStar className="inline" />
                            </div>
                            <p className="text-gray-400 text-sm">
                                Real feedback from event attendees
                            </p>
                        </div>
                    </div>

                    {/* Review Form */}
                    {user && (
                        <div id="review-form" className="bg-[#1c1c20] border border-white/10 rounded-2xl p-6 mb-8">

                            {myReview && !editingReview ? (
                                <div>
                                    <h3 className="text-lg font-bold mb-2">
                                        You've already reviewed this event
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        You can edit or delete your existing review below.
                                    </p>
                                </div>
                            ) : canReview || editingReview ? (
                                <form onSubmit={handleReviewSubmit}>
                                    <h3 className="text-xl font-black mb-2">
                                        {editingReview ? 'Edit Your Review' : 'Share Your Experience'}
                                    </h3>

                                    <p className="text-gray-500 text-sm mb-5">
                                        How would you rate this event?
                                    </p>

                                    {/* Star Selection */}
                                    <div className="flex items-center gap-2 mb-6">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <button
                                                type="button"
                                                key={star}
                                                onClick={() => setRating(star)}
                                                onMouseEnter={() => setHoverRating(star)}
                                                onMouseLeave={() => setHoverRating(0)}
                                                className="text-3xl sm:text-4xl transition-transform hover:scale-110"
                                            >
                                                {star <= (hoverRating || rating) ? (
                                                    <FaStar className="text-orange-400" />
                                                ) : (
                                                    <FaRegStar className="text-gray-600" />
                                                )}
                                            </button>
                                        ))}
                                        <span className="text-orange-400 font-bold ml-2">
                                            {rating}/5
                                        </span>
                                    </div>

                                    <textarea
                                        value={comment}
                                        onChange={e => setComment(e.target.value)}
                                        placeholder="Tell others about your experience..."
                                        rows="4"
                                        maxLength="1000"
                                        required
                                        className="w-full bg-[#09090b] border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 outline-none focus:border-orange-500 transition resize-none"
                                    />

                                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                                        <p className="text-gray-600 text-xs">
                                            {comment.length}/1000 characters
                                        </p>

                                        <div className="flex gap-3">
                                            {editingReview && (
                                                <button
                                                    type="button"
                                                    onClick={cancelEditing}
                                                    className="px-5 py-3 rounded-xl bg-white/10 text-gray-300 font-bold hover:bg-white/20 transition"
                                                >
                                                    Cancel
                                                </button>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={submittingReview}
                                                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition disabled:opacity-50"
                                            >
                                                {submittingReview
                                                    ? 'Submitting...'
                                                    : editingReview ? 'Update Review' : 'Submit Review'
                                                }
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            ) : (
                                <div>
                                    <h3 className="text-lg font-bold mb-2">
                                        Your experience matters!
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        You can submit a review after your event booking is confirmed and payment is completed (if applicable).
                                    </p>
                                </div>
                            )}

                            {reviewError && (
                                <p className="text-red-400 text-sm mt-4">{reviewError}</p>
                            )}

                            {reviewMessage && (
                                <p className="text-green-400 text-sm mt-4">{reviewMessage}</p>
                            )}
                        </div>
                    )}

                    {!user && (
                        <div className="bg-[#1c1c20] rounded-2xl p-6 mb-8 text-center">
                            <p className="text-gray-300 mb-4">
                                Login and book this event to share your experience.
                            </p>
                            <button
                                onClick={() => navigate('/login')}
                                className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-bold transition"
                            >
                                Login to Review
                            </button>
                        </div>
                    )}

                    {/* Reviews List */}
                    <div>
                        <h3 className="text-xl font-black mb-6">
                            What Attendees Say ({totalReviews})
                        </h3>

                        {reviewLoading ? (
                            <div className="text-center py-10 text-gray-500">
                                Loading reviews...
                            </div>
                        ) : reviewError && reviews.length === 0 ? (
                            <div className="text-center py-10 text-red-400">
                                {reviewError}
                            </div>
                        ) : reviews.length === 0 ? (
                            <div className="text-center py-12 bg-[#1c1c20] rounded-2xl">
                                <FaStar className="text-4xl text-gray-600 mx-auto mb-4" />
                                <h4 className="text-lg font-bold text-gray-300">
                                    No Reviews Yet
                                </h4>
                                <p className="text-gray-500 text-sm mt-2">
                                    Be the first to share your experience!
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {reviews.map(review => {
                                    const isMyReview =
                                        review.userId?._id === user?.id ||
                                        review.userId?._id === user?._id;

                                    return (
                                        <div
                                            key={review._id}
                                            className="bg-[#1c1c20] border border-white/5 rounded-2xl p-5 sm:p-6"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-4">

                                                <div className="flex items-center gap-3">
                                                    <div className="w-11 h-11 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center font-black text-lg">
                                                        {(review.userId?.name || 'U').charAt(0).toUpperCase()}
                                                    </div>

                                                    <div>
                                                        <h4 className="font-bold text-white">
                                                            {review.userId?.name || 'Event Attendee'}
                                                        </h4>
                                                        <p className="text-gray-600 text-xs mt-1">
                                                            {new Date(review.createdAt).toLocaleDateString('en-IN', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col items-end gap-2">
                                                    {renderStars(review.rating)}

                                                    {isMyReview && (
                                                        <div className="flex gap-3 text-sm">
                                                            <button
                                                                onClick={() => handleEditReview(review)}
                                                                className="text-orange-400 hover:text-orange-300 flex items-center gap-1"
                                                            >
                                                                <FaEdit /> Edit
                                                            </button>

                                                            <button
                                                                onClick={() => handleDeleteReview(review._id)}
                                                                className="text-red-400 hover:text-red-300 flex items-center gap-1"
                                                            >
                                                                <FaTrash /> Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <p className="text-gray-400 leading-7 mt-5 whitespace-pre-wrap">
                                                {review.comment}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default EventDetail;
