
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaSearch,
    FaTicketAlt,
    FaArrowRight,
    FaMusic,
    FaMicrophone,
    FaPalette,
    FaFutbol,
    FaLaptopCode,
    FaUtensils,
    FaTheaterMasks,
    FaGithub,
    FaInstagram,
    FaFacebookF,
    FaYoutube
} from 'react-icons/fa';

const categories = [
    {
        name: 'Music',
        icon: <FaMusic />,
        image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600'
    },
    {
        name: 'Comedy',
        icon: <FaMicrophone />,
        image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600'
    },
    {
        name: 'Art & Culture',
        icon: <FaPalette />,
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600'
    },
    {
        name: 'Sports',
        icon: <FaFutbol />,
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600'
    },
    {
        name: 'Technology',
        icon: <FaLaptopCode />,
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600'
    },
    {
        name: 'Food & Drinks',
        icon: <FaUtensils />,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600'
    },
    {
        name: 'Theater',
        icon: <FaTheaterMasks />,
        image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600'
    }
];

const Home = () => {

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400);

        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            setLoading(true);

            const { data } = await api.get(
                `/events?search=${encodeURIComponent(search)}`
            );

            const eventList = Array.isArray(data)
                ? data
                : Array.isArray(data.events)
                    ? data.events
                    : Array.isArray(data.data)
                        ? data.data
                        : [];

            setEvents(eventList);

        } catch (error) {
            console.error('Error fetching events:', error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-[#09090b] text-white min-h-screen overflow-hidden">

            {/* HERO SECTION */}

            <section className="relative min-h-[780px] md:min-h-[850px] flex items-center">

                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?w=2000')"
                    }}
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/30" />

                <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-36 pb-20">

                    <div className="inline-flex items-center gap-3 border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8">

                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />

                        <span className="text-xs tracking-[2px] uppercase text-white/80">
                            Your world. Your experiences.
                        </span>

                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.95] tracking-tighter max-w-4xl">

                        MAKE EVERY
                        <br />

                        MOMENT

                        <br />

                        <span className="text-orange-500 italic">
                            COUNT.
                        </span>

                    </h1>

                    <p className="text-gray-300 text-base md:text-lg max-w-lg mt-8 leading-relaxed">

                        Discover extraordinary experiences, unforgettable
                        concerts and events that bring people together.
                        Your next great memory starts here.

                    </p>

                    {/* SEARCH BAR */}

                    <div className="w-full max-w-xl mt-9 flex flex-col sm:flex-row gap-3">

                        <div className="flex items-center flex-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-5 py-4">

                            <FaSearch className="text-orange-500 mr-3" />

                            <input
                                type="text"
                                placeholder="Search your next experience..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="bg-transparent outline-none text-white w-full placeholder-gray-400 text-sm"
                            />

                        </div>

                        <Link
                            to="/"
                            className="bg-orange-500 hover:bg-orange-600 px-7 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition"
                        >
                            Explore <FaArrowRight />
                        </Link>

                    </div>

                    <div className="flex flex-wrap gap-12 mt-20 border-t border-white/20 pt-7 max-w-xl">

                        <div>
                            <h3 className="text-3xl font-bold">01.</h3>
                            <p className="text-gray-400 text-xs tracking-widest mt-2">DISCOVER</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold">02.</h3>
                            <p className="text-gray-400 text-xs tracking-widest mt-2">BOOK</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold">03.</h3>
                            <p className="text-gray-400 text-xs tracking-widest mt-2">EXPERIENCE</p>
                        </div>

                    </div>

                </div>
            </section>


            {/* CATEGORIES SECTION */}

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">

                <div className="flex items-center justify-between mb-8">

                    <div>
                        <p className="text-orange-500 text-sm font-bold tracking-widest mb-2">
                            ━━ BROWSE BY CATEGORY
                        </p>

                        <h2 className="text-3xl md:text-4xl font-extrabold">
                            Find Your Perfect Event
                        </h2>
                    </div>

                    <Link
                        to="/"
                        className="hidden sm:flex items-center gap-2 text-orange-500 font-semibold hover:gap-4 transition-all"
                    >
                        Explore All <FaArrowRight />
                    </Link>

                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

                    {categories.map((category, index) => (

                        <div
                            key={index}
                            className="relative h-36 md:h-44 rounded-2xl overflow-hidden group cursor-pointer border border-white/10"
                        >

                            <img
                                src={category.image}
                                alt={category.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white font-bold">

                                <span className="text-orange-400 text-lg">
                                    {category.icon}
                                </span>

                                {category.name}

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* UPCOMING EVENTS */}

            <section id="upcoming-events" className="max-w-7xl mx-auto px-6 md:px-10 py-16">

                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">

                    <div>
                        <p className="text-orange-500 text-sm font-bold tracking-widest mb-2">
                            ━━ TRENDING EXPERIENCES
                        </p>

                        <h2 className="text-3xl md:text-4xl font-extrabold">
                            Most Booked This Week
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Find something exciting happening around you.
                        </p>
                    </div>

                    <span className="text-gray-400 text-sm">
                        {events.length} Events Found
                    </span>

                </div>

                {loading ? (

                    <div className="text-center py-20 text-orange-500">
                        Loading amazing events...
                    </div>

                ) : events.length === 0 ? (

                    <div className="text-center py-20 border border-white/10 rounded-2xl">

                        <FaTicketAlt className="text-5xl text-gray-600 mx-auto mb-5" />

                        <h3 className="text-xl font-bold">
                            No Events Found
                        </h3>

                        <p className="text-gray-400 mt-2">
                            Try searching for something else.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                        {events.map((event) => (

                            <div
                                key={event._id}
                                className="bg-[#151518] border border-white/10 rounded-2xl overflow-hidden group hover:-translate-y-2 hover:border-orange-500/40 transition duration-500"
                            >

                                <div className="relative h-56 overflow-hidden">

                                    {event.image ? (

                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                        />

                                    ) : (

                                        <div className="w-full h-full bg-[#25252a] flex items-center justify-center text-gray-400 text-2xl font-bold">
                                            {event.category || 'Event'}
                                        </div>

                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                                    <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                                        {event.category || 'EVENT'}
                                    </span>

                                    <span className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold">
                                        {event.ticketPrice === 0
                                            ? 'FREE'
                                            : `₹${event.ticketPrice}`}
                                    </span>

                                </div>

                                <div className="p-6">

                                    <h3 className="text-xl font-bold mb-4 group-hover:text-orange-400 transition">
                                        {event.title}
                                    </h3>

                                    <div className="flex items-center gap-3 text-gray-400 text-sm mb-3">

                                        <FaCalendarAlt className="text-orange-500" />

                                        {new Date(event.date).toLocaleDateString(
                                            'en-IN',
                                            {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            }
                                        )}

                                    </div>

                                    <div className="flex items-center gap-3 text-gray-400 text-sm mb-6">

                                        <FaMapMarkerAlt className="text-orange-500" />

                                        {event.location}

                                    </div>

                                    <div className="w-full h-1.5 bg-white/10 rounded-full mb-3 overflow-hidden">

                                        <div
                                            className="h-full bg-orange-500 rounded-full"
                                            style={{
                                                width: `${event.totalSeats > 0
                                                    ? Math.min(100, Math.max(0, (event.availableSeats / event.totalSeats) * 100))
                                                    : 0}%`
                                            }}
                                        />

                                    </div>

                                    <p className="text-xs text-gray-500 mb-5">
                                        {event.availableSeats} of {event.totalSeats} seats remaining
                                    </p>

                                    <Link
                                        to={`/events/${event._id}`}
                                        className="flex items-center justify-between bg-white/5 hover:bg-orange-500 px-5 py-3 rounded-xl font-semibold transition group/btn"
                                    >

                                        View Details

                                        <FaArrowRight className="group-hover/btn:translate-x-1 transition" />

                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* AI ASSISTANT SECTION */}

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">

                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#17131e]">

                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_50%,#7c3aed,transparent_45%)]" />

                    <div className="relative grid md:grid-cols-2 items-center gap-10 p-8 md:p-16">

                        <div>

                            <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-xs font-bold">
                                ✦ SMART EVENT DISCOVERY
                            </span>

                            <h2 className="text-4xl md:text-5xl font-black mt-7 leading-tight">
                                Meet Your
                                <br />
                                <span className="text-orange-500">
                                    AI Assistant.
                                </span>
                            </h2>

                            <p className="text-gray-400 mt-6 leading-relaxed max-w-md">
                                Not sure what to attend next? Let our AI Assistant
                                help you discover events based on your interests
                                and preferences.
                            </p>

                            <Link
                                to="/ai"
                                className="inline-flex items-center gap-3 mt-8 bg-orange-500 hover:bg-orange-600 px-7 py-4 rounded-full font-bold transition"
                            >
                                Try AI Assistant <FaArrowRight />
                            </Link>

                        </div>

                        <div className="relative">

                            <img
                                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000"
                                alt="AI technology"
                                className="w-full h-64 md:h-80 object-cover rounded-2xl opacity-80"
                            />

                            <div className="absolute bottom-5 left-5 right-5 bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-4">

                                <p className="text-orange-400 text-xs font-bold mb-2">
                                    EVENTIFY AI
                                </p>

                                <p className="text-white text-sm">
                                    ✨ Let's find your next unforgettable experience!
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* FOOTER */}

            <footer className="border-t border-white/10 bg-[#070708] mt-10">

                <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

                    <div>

                        <Link to="/" className="flex items-center gap-3 mb-5">

                            <div className="bg-orange-500 p-2 rounded-lg">
                                <FaTicketAlt className="text-white text-xl" />
                            </div>

                            <span className="text-2xl font-extrabold">
                                Event<span className="text-orange-500">ify.</span>
                            </span>

                        </Link>

                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Discover, book and experience amazing events.
                            Make every moment count with Eventify.
                        </p>

                    </div>

                    <div>

                        <h3 className="font-bold text-lg mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4 text-gray-400">

                            <Link to="/" className="hover:text-orange-500 transition">
                                Home
                            </Link>

                            <Link to="/" className="hover:text-orange-500 transition">
                                Explore Events
                            </Link>

                            <Link to="/ai" className="hover:text-orange-500 transition">
                                AI Assistant
                            </Link>

                            <Link to="/login" className="hover:text-orange-500 transition">
                                Login
                            </Link>

                            <Link to="/register" className="hover:text-orange-500 transition">
                                Register
                            </Link>

                        </div>

                    </div>

                    <div>

                        <h3 className="font-bold text-lg mb-5">
                            Follow Us
                        </h3>

                        <p className="text-gray-400 mb-5">
                            Stay connected with Eventify.
                        </p>

                        <div className="flex gap-3">

                            {[
                                { icon: <FaGithub />, url: 'https://github.com/kushalsingh125' },
                                { icon: <FaInstagram />, url: 'https://instagram.com' },
                                { icon: <FaFacebookF />, url: 'https://facebook.com' },
                                { icon: <FaYoutube />, url: 'https://youtube.com' }
                            ].map((social, index) => (

                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 flex items-center justify-center transition text-white"
                                >
                                    {social.icon}
                                </a>

                            ))}

                        </div>

                    </div>

                </div>

                <div className="border-t border-white/10">

                    <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">

                        <p>
                            © {new Date().getFullYear()} Eventify. All rights reserved.
                        </p>

                        <p>
                            Made with <span className="text-orange-500">♥</span> for Event Lovers
                        </p>

                    </div>

                </div>

            </footer>

        </main>
    );
};

export default Home;
