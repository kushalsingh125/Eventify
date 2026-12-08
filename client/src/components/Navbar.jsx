
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import logo from '../assets/eventify-logo.png';
import {
    FaTicketAlt,
    FaArrowRight,
    FaBars,
    FaTimes
} from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate('/login');
    };

    const closeMenu = () => setMenuOpen(false);

    const navLink =
        "text-white/75 hover:text-orange-500 transition duration-300 font-medium";

    return (
        <nav className="absolute top-0 left-0 w-full z-50 px-5 md:px-10 py-4">

            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* LOGO */}
                <Link to="/" className="flex items-center">
    <img
        src={logo}
        alt="Eventify"
        className="h-12 w-auto object-contain"
    />
</Link>

                {/* DESKTOP NAV LINKS */}
                <div className="hidden md:flex items-center gap-9 px-6 py-2.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10  text-sm">

                    <Link to="/" className={navLink}>
                        Home
                    </Link>

                    <Link to="/" className={navLink}>
                        Explore Events
                    </Link>

                    <Link to="/ai" className={navLink}>
                        AI Assistant <span className="text-orange-400">✦</span>
                    </Link>

                </div>

                {/* DESKTOP AUTH BUTTONS */}
                <div className="hidden md:flex items-center gap-6">

                    {user ? (
                        <>
                            <Link
                                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                className={navLink}
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition duration-300 flex items-center gap-2  text-sm"
                            >
                                Logout <FaArrowRight size={12} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={navLink}>
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition duration-300 flex items-center gap-2 shadow-lg shadow-orange-500/20"
                            >
                                Get Started <FaArrowRight size={12} />
                            </Link>
                        </>
                    )}

                </div>

                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-white text-2xl p-2"
                    aria-label="Toggle navigation menu"
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="md:hidden mt-5 bg-[#151517]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">

                    <div className="flex flex-col gap-6">

                        <Link to="/" onClick={closeMenu} className={navLink}>
                            Home
                        </Link>

                        <Link to="/" onClick={closeMenu} className={navLink}>
                            Explore Events
                        </Link>

                        <Link to="/ai" onClick={closeMenu} className={navLink}>
                            AI Assistant ✦
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                    onClick={closeMenu}
                                    className={navLink}
                                >
                                    Dashboard
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="bg-orange-500 text-white py-3 rounded-full font-semibold"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className={navLink}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className="bg-orange-500 text-white text-center py-3 rounded-full font-bold"
                                >
                                    Get Started →
                                </Link>
                            </>
                        )}

                    </div>
                </div>
            )}

        </nav>
    );
};

export default Navbar;
