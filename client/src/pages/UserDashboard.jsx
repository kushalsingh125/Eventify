
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaTicketAlt,
    FaTimesCircle,
    FaCalendarAlt,
    FaCheckCircle,
    FaClock,
    FaArrowRight,
    FaMapMarkerAlt,
    FaWallet,
    FaUserCircle
} from 'react-icons/fa';
import QRCode from 'react-qr-code';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        fetchBookings();
    }, [user, navigate]);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get('/bookings/my');
            setBookings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching bookings', error);
        } finally {
            setLoading(false);
        }
    };

    const cancelBooking = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking request?')) {
            try {
                await api.delete(`/bookings/${id}`);
                fetchBookings();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(
        booking => booking.status === 'confirmed'
    ).length;
    const pendingBookings = bookings.filter(
        booking => booking.status === 'pending'
    ).length;
    const cancelledBookings = bookings.filter(
        booking => booking.status === 'cancelled'
    ).length;

    const totalSpent = bookings
        .filter(booking => booking.paymentStatus === 'paid')
        .reduce((total, booking) => total + Number(booking.amount || 0), 0);

    const stats = [
        {
            title: 'Total Bookings',
            value: totalBookings,
            icon: <FaTicketAlt />,
            color: 'text-orange-500',
            bg: 'bg-orange-500/10'
        },
        {
            title: 'Confirmed',
            value: confirmedBookings,
            icon: <FaCheckCircle />,
            color: 'text-green-400',
            bg: 'bg-green-500/10'
        },
        {
            title: 'Pending',
            value: pendingBookings,
            icon: <FaClock />,
            color: 'text-yellow-400',
            bg: 'bg-yellow-500/10'
        },
        {
            title: 'Cancelled',
            value: cancelledBookings,
            icon: <FaTimesCircle />,
            color: 'text-red-400',
            bg: 'bg-red-500/10'
        }
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400 font-medium">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white pt-28 pb-16 px-4 sm:px-6 lg:px-10">

            <div className="max-w-7xl mx-auto">

                {/* Welcome Section */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1c1917] via-[#292018] to-[#171717] border border-white/10 p-7 md:p-10 mb-10">

                    <div className="absolute -right-10 -top-20 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">

                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-orange-500 flex items-center justify-center text-3xl md:text-4xl font-black text-white shadow-lg shadow-orange-500/20">
                                {user?.name?.charAt(0)?.toUpperCase() || <FaUserCircle />}
                            </div>

                            <div>
                                <p className="text-orange-400 text-xs md:text-sm font-bold tracking-[3px] uppercase mb-2">
                                    Your Personal Space
                                </p>

                                <h1 className="text-2xl md:text-4xl font-black tracking-tight">
                                    Welcome back, {user?.name || 'User'}!
                                </h1>

                                <p className="text-gray-400 text-sm mt-2">
                                    Manage your bookings and explore your experiences.
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3.5 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-orange-500/20"
                        >
                            Explore Events <FaArrowRight />
                        </Link>

                    </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-[#141416] border border-white/10 rounded-2xl p-5 md:p-6 hover:border-orange-500/40 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <div className={`w-11 h-11 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center text-xl`}>
                                    {stat.icon}
                                </div>
                                <span className="text-2xl md:text-3xl font-black">
                                    {stat.value}
                                </span>
                            </div>

                            <p className="text-gray-400 text-sm font-medium">
                                {stat.title}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Spending Summary */}
                <div className="bg-[#141416] border border-white/10 rounded-2xl p-6 mb-10 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-gray-400 text-sm font-medium mb-2">
                            Total Paid Amount
                        </p>
                        <h2 className="text-3xl font-black text-white">
                            ₹{totalSpent.toLocaleString('en-IN')}
                        </h2>
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-2xl">
                        <FaWallet />
                    </div>
                </div>

                {/* Bookings Heading */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
                    <div>
                        <p className="text-orange-500 text-xs font-bold tracking-[3px] uppercase mb-2">
                            Your Experiences
                        </p>
                        <h2 className="text-2xl md:text-3xl font-black">
                            My Bookings
                        </h2>
                    </div>

                    <p className="text-gray-500 text-sm">
                        {totalBookings} {totalBookings === 1 ? 'booking' : 'bookings'} found
                    </p>
                </div>

                {/* Empty State */}
                {bookings.length === 0 ? (

                    <div className="bg-[#141416] border border-white/10 rounded-3xl p-10 md:p-16 text-center">

                        <div className="w-20 h-20 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-4xl mx-auto mb-6">
                            <FaTicketAlt />
                        </div>

                        <h3 className="text-2xl font-black mb-3">
                            No Bookings Yet
                        </h3>

                        <p className="text-gray-400 mb-8 max-w-md mx-auto">
                            You haven't booked any events yet. Discover amazing experiences and make your next moment unforgettable.
                        </p>

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-xl transition"
                        >
                            Browse Events <FaArrowRight />
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {bookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="group bg-[#141416] border border-white/10 rounded-2xl overflow-hidden hover:border-orange-500/40 transition-all duration-300 flex flex-col"
                            >

                                {/* Event Image */}
                                <div className="relative h-48 bg-[#222] overflow-hidden">

                                    {booking.eventId?.image ? (
                                        <img
                                            src={booking.eventId.image}
                                            alt={booking.eventId.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-orange-500/40 text-5xl">
                                            <FaTicketAlt />
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                                    <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center gap-3">

                                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                            booking.status === 'confirmed'
                                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                : booking.status === 'cancelled'
                                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                        }`}>
                                            {booking.status}
                                        </span>

                                        <span className="text-xs font-bold text-white bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full">
                                            {booking.paymentStatus?.replace('_', ' ') || 'Not Paid'}
                                        </span>

                                    </div>
                                </div>

                                {/* Booking Details */}
                                <div className="p-5 flex-grow">

                                    {booking.eventId ? (
                                        <>
                                            <h3 className="text-xl font-black mb-4 leading-tight group-hover:text-orange-400 transition">
                                                {booking.eventId.title}
                                            </h3>

                                            <div className="space-y-3 text-sm text-gray-400">

                                                <p className="flex items-center gap-3">
                                                    <FaCalendarAlt className="text-orange-500 shrink-0" />
                                                    {booking.eventId.date
                                                        ? new Date(booking.eventId.date).toLocaleDateString('en-IN', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric'
                                                        })
                                                        : 'Date unavailable'
                                                    }
                                                </p>

                                                <p className="flex items-center gap-3">
                                                    <FaMapMarkerAlt className="text-orange-500 shrink-0" />
                                                    {booking.eventId.location || 'Location unavailable'}
                                                </p>

                                                <p className="flex items-center gap-3">
                                                    <FaTicketAlt className="text-orange-500 shrink-0" />
                                                    Booking Date: {booking.bookedAt
                                                        ? new Date(booking.bookedAt).toLocaleDateString('en-IN')
                                                        : 'Unavailable'
                                                    }
                                                </p>

                                            </div>

                                            <div className="mt-5 pt-4 border-t border-white/10 flex justify-between items-center">
                                                <span className="text-gray-500 text-sm">Ticket Amount</span>
                                                <span className="text-xl font-black text-orange-400">
                                                    {booking.amount === 0 ? 'FREE' : `₹${booking.amount}`}
                                                </span>
                                            </div>

                                            {/* QR Ticket */}
                                            {booking.status === 'confirmed' && booking.ticketCode && (
                                                <div className="mt-5 bg-white rounded-2xl p-5 text-center">

                                                    <h4 className="text-gray-900 font-black text-lg mb-1">
                                                        Your Event Ticket
                                                    </h4>

                                                    <p className="text-gray-500 text-xs mb-4">
                                                        Show this QR code at the event entrance
                                                    </p>

                                                    <div className="inline-block bg-white p-2 rounded-xl">
                                                        <QRCode
                                                            value={booking.ticketCode}
                                                            size={150}
                                                        />
                                                    </div>

                                                    <p className="text-gray-500 text-xs mt-3">
                                                        Ticket Code
                                                    </p>

                                                    <p className="text-gray-900 text-xs font-bold font-mono break-all mt-1">
                                                        {booking.ticketCode}
                                                    </p>

                                                    <div className="mt-4 inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-bold">
                                                        <FaCheckCircle /> Ticket Confirmed
                                                    </div>

                                                </div>
                                            )}

                                            {booking.status === 'confirmed' && !booking.ticketCode && (
                                                <div className="mt-5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 p-3 rounded-xl text-sm">
                                                    Ticket QR is not available for this booking yet.
                                                </div>
                                            )}

                                        </>
                                    ) : (
                                        <p className="text-red-400 text-sm">
                                            Event details unavailable (might have been deleted).
                                        </p>
                                    )}

                                </div>

                                {/* Booking Actions */}
                                <div className="p-5 border-t border-white/10 flex items-center justify-between gap-3">

                                    {booking.eventId && booking.status !== 'cancelled' ? (
                                        <>
                                            <Link
                                                to={`/events/${booking.eventId._id}`}
                                                className="text-orange-400 hover:text-orange-300 font-bold text-sm inline-flex items-center gap-2 transition"
                                            >
                                                View Event <FaArrowRight />
                                            </Link>

                                            <button
                                                onClick={() => cancelBooking(booking._id)}
                                                className="text-red-400 hover:text-red-300 font-bold text-sm inline-flex items-center gap-2 transition"
                                            >
                                                <FaTimesCircle /> Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <div className="w-full text-center text-gray-500 text-sm font-medium">
                                            Booking Cancelled
                                        </div>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>
        </div>
    );
};

export default UserDashboard;
