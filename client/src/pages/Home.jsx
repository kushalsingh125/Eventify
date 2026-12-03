import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaSearch,
    FaRegClock,
    FaTicketAlt,
    FaShieldAlt,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
    FaGithub
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400); // 400ms debounce
        return () => clearTimeout(timeoutId);
    }, [search]);

   const fetchEvents = async () => {
    try {
        setLoading(true);

        const { data } = await api.get(
            `/events?search=${encodeURIComponent(search)}`
        );

        console.log("API DATA:", data);

        const eventList = Array.isArray(data)
            ? data
            : Array.isArray(data.events)
                ? data.events
                : Array.isArray(data.data)
                    ? data.data
                    : [];

        setEvents(eventList);

    } catch (error) {
        console.error("Error fetching events:", error.response?.data || error.message);
        setEvents([]);
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-slate-800 text-white rounded-3xl overflow-hidden mb-12 shadow-2xl">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="bg-white/20 text-white backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/20">Welcome to Eventify</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight drop-shadow-lg">
                        Find Your Next <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Unforgettable</span> Experience
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover the best tech conferences, late-night music festivals, and hands-on workshops happening directly in your area. Secure your spot today.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-6 text-gray-500 text-xl group-focus-within:text-black transition-colors" />
                        <input
                            type="text"
                            placeholder="Search events by title..."
                            className="w-full pl-16 pr-6 py-5 rounded-full text-lg text-black bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-gray-500 focus:outline-none transition-all placeholder-gray-400 font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Why Choose Us / Features row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
                <div className="bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaRegClock />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">Fast Booking</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">Secure your tickets instantly with our fast streamlined booking infrastructure built for speed.</p>
                </div>
                <div className="bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaTicketAlt />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">Seamless Access</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">Download tickets instantly or manage them right from your personal dashboard with easily.</p>
                </div>
                <div className="bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaShieldAlt />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">Secure Platform</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">All transactions and registrations are bounded by cutting-edge security and 2FA OTP tech.</p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-8 px-2 border-b border-gray-200 pb-4">
                <h2 className="text-3xl font-extrabold text-gray-900">Upcoming Events</h2>
                <div className="text-gray-500 font-medium">{events.length} results found</div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading events...</div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 text-xl text-gray-500">No events found matching your search.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => (
                        <div key={event._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col">
                            <div className="h-48 bg-gray-200 overflow-hidden relative">
                                {event.image ? (
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-600 font-bold text-2xl">
                                        {event.category || 'Event'}
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                    {event.ticketPrice === 0 ? <span className="text-green-600">FREE</span> : <span className="text-gray-900">₹{event.ticketPrice}</span>}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">{event.category}</div>
                                <h2 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h2>
                                <div className="flex flex-col gap-2 mb-4 text-gray-600 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-gray-400" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <div className="mt-auto">
                                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                        <div className="bg-gray-700 h-2 rounded-full" style={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-4">{event.availableSeats} of {event.totalSeats} seats remaining</p>
                                    <Link to={`/events/${event._id}`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2 rounded-lg transition">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer Section */}
<footer className="w-full  mt-20 border-t border-[#F3D5CF] bg-slate-300">
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
            <div className="flex items-center gap-3 mb-4">
                <FaTicketAlt className="text-[#F26B5B] text-3xl" />
                <span className="text-2xl font-bold text-gray-900">Eventify</span>
            </div>

            <p className="text-gray-600 leading-relaxed max-w-sm">
                Discover, book, and experience amazing events. Make every moment
                special with Eventify.
            </p>

            <p className="mt-5 text-sm font-medium text-[#F26B5B]">
                Discover. Book. Experience.
            </p>
        </div>

        {/* Quick Links */}
        <div className="lg:border-l lg:border-r lg:border-[#F3D5CF] lg:px-10">
            <h3 className="text-lg font-bold text-gray-900 mb-5">Quick Links</h3>

            <div className="flex flex-col items-start gap-3">
                <Link to="/" className="text-gray-600 hover:text-[#F26B5B] transition">
                    Events
                </Link>
                <Link to="/ai" className="text-gray-600 hover:text-[#F26B5B] transition">
                    AI Assistant
                </Link>
                <Link to="/dashboard" className="text-gray-600 hover:text-[#F26B5B] transition">
                    Dashboard
                </Link>
                <Link to="/login" className="text-gray-600 hover:text-[#F26B5B] transition">
                    Login
                </Link>
                <Link to="/register" className="text-gray-600 hover:text-[#F26B5B] transition">
                    Register
                </Link>
            </div>
        </div>

        {/* Social Links */}
        <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Follow Us</h3>
            <p className="text-gray-600 mb-5">
                Stay connected with Eventify on social media.
            </p>

            <div className="flex flex-wrap gap-3">
                <a
                    href="https://facebook.com/your-page"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-11 h-11 rounded-full bg-[#FFF0ED] text-[#F26B5B] flex items-center justify-center hover:bg-[#F26B5B] hover:text-white transition"
                >
                    <FaFacebookF />
                </a>

                <a
                    href="https://github.com/kushalsingh125"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-full bg-[#FFF0ED] text-[#F26B5B] flex items-center justify-center hover:bg-[#F26B5B] hover:text-white transition"
                >
                    <FaGithub />
                </a>

                <a
                    href="https://instagram.com/your-account"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-full bg-[#FFF0ED] text-[#F26B5B] flex items-center justify-center hover:bg-[#F26B5B] hover:text-white transition"
                >
                    <FaInstagram />
                </a>

                <a
                    href="https://youtube.com/@your-channel"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-11 h-11 rounded-full bg-[#FFF0ED] text-[#F26B5B] flex items-center justify-center hover:bg-[#F26B5B] hover:text-white transition"
                >
                    <FaYoutube />
                </a>

                <a
                    href="https://linkedin.com/company/your-page"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-full bg-[#FFF0ED] text-[#F26B5B] flex items-center justify-center hover:bg-[#F26B5B] hover:text-white transition"
                >
                    <FaLinkedinIn />
                </a>
            </div>
        </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-[#F3D5CF]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
            <p>
                © {new Date().getFullYear()} <span className="font-semibold text-[#F26B5B]">Eventify.</span>
                {' '}All rights reserved.
            </p>

            <p>
                Made with <span className="text-[#F26B5B]">♥</span> for Event Lovers
            </p>
        </div>
    </div>
</footer>
        </div>
    );
};

export default Home;