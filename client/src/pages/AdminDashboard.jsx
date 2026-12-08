
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';
import {
    FaTicketAlt,
    FaCalendarAlt,
    FaUsers,
    FaRupeeSign,
    FaClock,
    FaPlus,
    FaEdit,
    FaTrash,
    FaCheck,
    FaTimes,
    FaMapMarkerAlt,
    FaArrowRight,
    FaChartLine
} from 'react-icons/fa';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showEventForm, setShowEventForm] = useState(false);
    const [editingEventId, setEditingEventId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        totalSeats: '',
        ticketPrice: '',
        image: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }

        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings/my')
            ]);

            setEvents(Array.isArray(eventsRes.data) ? eventsRes.data : []);
            setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);

        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            date: '',
            location: '',
            category: '',
            totalSeats: '',
            ticketPrice: '',
            image: ''
        });

        setEditingEventId(null);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                ...formData,
                totalSeats: Number(formData.totalSeats),
                ticketPrice: Number(formData.ticketPrice)
            };

            if (editingEventId) {
                await api.put(`/events/${editingEventId}`, payload);
            } else {
                await api.post('/events', payload);
            }

            setShowEventForm(false);
            resetForm();
            await fetchData();

        } catch (error) {
            alert(error.response?.data?.message || 'Error saving event');
        }
    };

    const handleEditEvent = (event) => {
        setEditingEventId(event._id);

        setFormData({
            title: event.title || '',
            description: event.description || '',
            date: event.date ? new Date(event.date).toISOString().slice(0, 10) : '',
            location: event.location || '',
            category: event.category || '',
            totalSeats: event.totalSeats ?? '',
            ticketPrice: event.ticketPrice ?? '',
            image: event.image || ''
        });

        setShowEventForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await api.delete(`/events/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting event');
            }
        }
    };

    const handleConfirmBooking = async (id, paymentStatus) => {
        try {
            await api.put(`/bookings/${id}/confirm`, { paymentStatus });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error confirming booking');
        }
    };

    const handleCancelBooking = async (id) => {
        if (window.confirm("Cancel this user's booking request?")) {
            try {
                await api.delete(`/bookings/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    const paidBookings = bookings.filter(
        b => b.paymentStatus === 'paid' && b.status === 'confirmed'
    );

    const revenue = paidBookings.reduce((sum, b) => sum + (b.amount || 0), 0);

    const paidClients = new Set(
        paidBookings.map(b => b.userId?._id).filter(Boolean)
    ).size;

    const pendingBookings = bookings.filter(b => b.status === 'pending').length;

    const inputClass =
        "w-full bg-[#111114] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-orange-500 transition";

    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-orange-500 text-xl font-bold">
                Loading Admin Dashboard...
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#09090b] text-white pt-28 pb-16">

            <div className="max-w-7xl mx-auto px-5 md:px-8">

                {/* HEADER */}

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">

                    <div>
                        <div className="flex items-center gap-2 text-orange-500 text-xs font-bold tracking-[3px] mb-3">
                            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                            EVENTIFY ADMIN PANEL
                        </div>

                        <h1 className="text-3xl md:text-5xl font-black tracking-tight">
                            Welcome back, <span className="text-orange-500">{user?.name || 'Admin'}</span>
                        </h1>

                        <p className="text-gray-400 mt-3">
                            Manage your events, bookings and platform activity.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            if (showEventForm) {
                                setShowEventForm(false);
                                resetForm();
                            } else {
                                resetForm();
                                setShowEventForm(true);
                            }
                        }}
                        className="bg-orange-500 hover:bg-orange-600 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition shadow-lg shadow-orange-500/20"
                    >
                        <FaPlus />
                        {showEventForm ? 'Cancel Creation' : 'Create New Event'}
                    </button>

                </div>


                {/* STATISTICS */}

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-12">

                    {[
                        {
                            title: 'Total Revenue',
                            value: `₹${revenue.toLocaleString('en-IN')}`,
                            icon: <FaRupeeSign />,
                            color: 'text-green-400',
                            bg: 'bg-green-500/10'
                        },
                        {
                            title: 'Total Events',
                            value: events.length,
                            icon: <FaCalendarAlt />,
                            color: 'text-orange-400',
                            bg: 'bg-orange-500/10'
                        },
                        {
                            title: 'Paid Clients',
                            value: paidClients,
                            icon: <FaUsers />,
                            color: 'text-blue-400',
                            bg: 'bg-blue-500/10'
                        },
                        {
                            title: 'Pending Requests',
                            value: pendingBookings,
                            icon: <FaClock />,
                            color: 'text-yellow-400',
                            bg: 'bg-yellow-500/10'
                        }
                    ].map((stat, index) => (

                        <div
                            key={index}
                            className="bg-[#151518] border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition"
                        >
                            <div className="flex items-center justify-between mb-5">

                                <p className="text-gray-400 text-sm font-semibold">
                                    {stat.title}
                                </p>

                                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center text-xl`}>
                                    {stat.icon}
                                </div>

                            </div>

                            <h2 className="text-3xl font-black">
                                {stat.value}
                            </h2>

                            <p className="text-gray-500 text-xs mt-3 flex items-center gap-2">
                                <FaChartLine className="text-orange-500" />
                                Current platform overview
                            </p>

                        </div>

                    ))}

                </div>


                {/* CREATE / EDIT EVENT FORM */}

                {showEventForm && (

                    <section className="bg-[#151518] border border-white/10 rounded-2xl p-6 md:p-9 mb-12">

                        <div className="flex items-center justify-between mb-8">

                            <div>
                                <p className="text-orange-500 text-xs tracking-widest font-bold mb-2">
                                    EVENT MANAGEMENT
                                </p>

                                <h2 className="text-2xl md:text-3xl font-black">
                                    {editingEventId ? 'Edit Event' : 'Create New Event'}
                                </h2>
                            </div>

                            <FaTicketAlt className="text-orange-500 text-3xl" />

                        </div>

                        <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <input
                                required
                                type="text"
                                placeholder="Event Title"
                                className={inputClass}
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />

                            <input
                                required
                                type="text"
                                placeholder="Category (Music, Tech...)"
                                className={inputClass}
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            />

                            <input
                                required
                                type="date"
                                className={`${inputClass} [color-scheme:dark]`}
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />

                            <input
                                required
                                type="text"
                                placeholder="Event Location"
                                className={inputClass}
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />

                            <input
                                required
                                type="number"
                                min="1"
                                placeholder="Total Seats"
                                className={inputClass}
                                value={formData.totalSeats}
                                onChange={e => setFormData({ ...formData, totalSeats: e.target.value })}
                            />

                            <input
                                required
                                type="number"
                                min="0"
                                placeholder="Ticket Price (0 for free)"
                                className={inputClass}
                                value={formData.ticketPrice}
                                onChange={e => setFormData({ ...formData, ticketPrice: e.target.value })}
                            />

                            <input
                                type="text"
                                placeholder="Event Image URL"
                                className={`${inputClass} md:col-span-2`}
                                value={formData.image}
                                onChange={e => setFormData({ ...formData, image: e.target.value })}
                            />

                            <textarea
                                required
                                placeholder="Write Event Description..."
                                className={`${inputClass} md:col-span-2 min-h-32 resize-y`}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />

                            <button
                                type="submit"
                                className="md:col-span-2 bg-orange-500 hover:bg-orange-600 rounded-xl py-4 font-bold transition"
                            >
                                {editingEventId ? 'Save Changes' : 'Publish Event'} →
                            </button>

                        </form>

                    </section>

                )}


                {/* EVENTS AND BOOKINGS */}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

                    {/* EVENTS */}

                    <section>

                        <div className="flex items-center justify-between mb-6">

                            <div>
                                <p className="text-orange-500 text-xs font-bold tracking-widest mb-2">
                                    YOUR COLLECTION
                                </p>

                                <h2 className="text-2xl font-black">
                                    All Events
                                </h2>
                            </div>

                            <span className="bg-orange-500/10 text-orange-400 px-4 py-2 rounded-full text-sm font-bold">
                                {events.length} Events
                            </span>

                        </div>

                        <div className="bg-[#151518] border border-white/10 rounded-2xl overflow-hidden">

                            {events.length === 0 ? (

                                <div className="p-12 text-center text-gray-400">
                                    <FaTicketAlt className="text-4xl mx-auto mb-4 text-gray-600" />
                                    No events created yet.
                                </div>

                            ) : (

                                <div className="max-h-[650px] overflow-y-auto divide-y divide-white/10">

                                    {events.map(event => (

                                        <div
                                            key={event._id}
                                            className="p-5 flex flex-col sm:flex-row gap-4 hover:bg-white/[0.03] transition"
                                        >

                                            {event.image ? (
                                                <img
                                                    src={event.image}
                                                    alt={event.title}
                                                    className="w-full sm:w-24 h-28 sm:h-24 object-cover rounded-xl"
                                                />
                                            ) : (
                                                <div className="w-full sm:w-24 h-28 sm:h-24 rounded-xl bg-white/5 flex items-center justify-center">
                                                    <FaTicketAlt className="text-3xl text-orange-500" />
                                                </div>
                                            )}

                                            <div className="flex-1 min-w-0">

                                                <span className="text-orange-400 text-xs font-bold uppercase tracking-wider">
                                                    {event.category}
                                                </span>

                                                <h3 className="font-bold text-lg mt-1 truncate">
                                                    {event.title}
                                                </h3>

                                                <p className="text-gray-400 text-xs mt-2 flex items-center gap-2">
                                                    <FaCalendarAlt className="text-orange-500" />
                                                    {new Date(event.date).toLocaleDateString()}
                                                </p>

                                                <p className="text-gray-400 text-xs mt-2 flex items-center gap-2">
                                                    <FaMapMarkerAlt className="text-orange-500" />
                                                    {event.location}
                                                </p>

                                                <div className="flex items-center gap-3 mt-3 text-xs">
                                                    <span className={event.availableSeats > 0 ? 'text-green-400' : 'text-red-400'}>
                                                        {event.availableSeats}/{event.totalSeats} seats
                                                    </span>

                                                    <span className="text-gray-500">
                                                        {event.ticketPrice === 0 ? 'FREE' : `₹${event.ticketPrice}`}
                                                    </span>
                                                </div>

                                            </div>

                                            <div className="flex sm:flex-col gap-2">

                                                <button
                                                    onClick={() => handleEditEvent(event)}
                                                    className="flex-1 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2"
                                                >
                                                    <FaEdit /> Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDeleteEvent(event._id)}
                                                    className="flex-1 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2"
                                                >
                                                    <FaTrash /> Delete
                                                </button>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </section>


                    {/* BOOKINGS */}

                    <section>

                        <div className="flex items-center justify-between mb-6">

                            <div>
                                <p className="text-orange-500 text-xs font-bold tracking-widest mb-2">
                                    CUSTOMER ACTIVITY
                                </p>

                                <h2 className="text-2xl font-black">
                                    Booking Requests
                                </h2>
                            </div>

                            <span className="bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-bold">
                                {bookings.length} Bookings
                            </span>

                        </div>

                        <div className="bg-[#151518] border border-white/10 rounded-2xl overflow-hidden">

                            {bookings.length === 0 ? (

                                <div className="p-12 text-center text-gray-400">
                                    <FaCalendarAlt className="text-4xl mx-auto mb-4 text-gray-600" />
                                    No bookings yet.
                                </div>

                            ) : (

                                <div className="max-h-[650px] overflow-y-auto divide-y divide-white/10">

                                    {bookings.map(booking => (

                                        <div
                                            key={booking._id}
                                            className="p-5 hover:bg-white/[0.03] transition"
                                        >

                                            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">

                                                <div>
                                                    <h3 className="font-bold text-lg">
                                                        {booking.eventId?.title || 'Deleted Event'}
                                                    </h3>

                                                    <p className="text-gray-400 text-xs mt-2">
                                                        {booking.userId?.name || 'Unknown User'}
                                                    </p>

                                                    <p className="text-gray-500 text-xs mt-1 break-all">
                                                        {booking.userId?.email || 'No email available'}
                                                    </p>
                                                </div>

                                                <div className="flex flex-wrap gap-2">

                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                                        booking.status === 'confirmed'
                                                            ? 'bg-green-500/10 text-green-400'
                                                            : booking.status === 'cancelled'
                                                                ? 'bg-red-500/10 text-red-400'
                                                                : 'bg-yellow-500/10 text-yellow-400'
                                                    }`}>
                                                        {booking.status}
                                                    </span>

                                                    {booking.status !== 'cancelled' && (
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                                            booking.paymentStatus === 'paid'
                                                                ? 'bg-blue-500/10 text-blue-400'
                                                                : 'bg-white/10 text-gray-400'
                                                        }`}>
                                                            {booking.paymentStatus?.replace('_', ' ')}
                                                        </span>
                                                    )}

                                                </div>

                                            </div>

                                            <div className="bg-black/30 rounded-xl p-4 space-y-3 text-sm">

                                                <div className="flex justify-between gap-3">
                                                    <span className="text-gray-500">Amount</span>
                                                    <span className="font-bold">
                                                        {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between gap-3">
                                                    <span className="text-gray-500">Booked On</span>
                                                    <span className="text-gray-300 text-right">
                                                        {booking.bookedAt ? new Date(booking.bookedAt).toLocaleString() : 'N/A'}
                                                    </span>
                                                </div>

                                                {booking.eventId && (
                                                    <div className="flex justify-between gap-3">
                                                        <span className="text-gray-500">Available Seats</span>
                                                        <span className="text-orange-400 font-bold">
                                                            {booking.eventId.availableSeats}/{booking.eventId.totalSeats}
                                                        </span>
                                                    </div>
                                                )}

                                            </div>

                                            {booking.status === 'pending' && (

                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">

                                                    <button
                                                        onClick={() => handleConfirmBooking(booking._id, 'paid')}
                                                        className="bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white py-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2"
                                                    >
                                                        <FaCheck /> Approve Paid
                                                    </button>

                                                    <button
                                                        onClick={() => handleConfirmBooking(booking._id, 'not_paid')}
                                                        className="bg-white/10 text-gray-300 hover:bg-white/20 py-3 rounded-lg text-xs font-bold transition"
                                                    >
                                                        Approve Undecided
                                                    </button>

                                                    <button
                                                        onClick={() => handleCancelBooking(booking._id)}
                                                        className="bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white py-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2"
                                                    >
                                                        <FaTimes /> Reject
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </section>

                </div>


                {/* BOTTOM NOTE */}

                <div className="mt-12 p-6 rounded-2xl border border-orange-500/20 bg-orange-500/5 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <div>
                        <h3 className="font-bold text-lg">
                            Everything under control.
                        </h3>

                        <p className="text-gray-400 text-sm mt-1">
                            Keep creating unforgettable experiences with Eventify.
                        </p>
                    </div>

                    <FaArrowRight className="text-orange-500 text-2xl" />

                </div>

            </div>

        </main>
    );
};

export default AdminDashboard;
