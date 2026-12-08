
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaTicketAlt,
    FaArrowRight
} from 'react-icons/fa';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white flex items-center justify-center px-4 pt-28 pb-12">

            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
                        <FaTicketAlt className="text-orange-500 text-3xl" />
                    </div>

                    <p className="text-orange-500 text-xs font-bold tracking-[4px] uppercase mb-3">
                        Welcome to Eventify
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-black mb-3">
                        Create Your <span className="text-orange-500">Account</span>
                    </h1>

                    <p className="text-gray-400 text-sm">
                        Join us and discover unforgettable experiences.
                    </p>

                </div>

                {/* Register Card */}
                <div className="bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl mb-6 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                Full Name
                            </label>

                            <div className="relative">
                                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    className="w-full bg-[#1c1c20] border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="w-full bg-[#1c1c20] border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    className="w-full bg-[#1c1c20] border border-white/10 rounded-xl pl-11 pr-12 py-3.5 text-white placeholder-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500 transition"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20 mt-3"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                            {!loading && <FaArrowRight />}
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="border-t border-white/10 mt-7 pt-6 text-center">

                        <p className="text-gray-400 text-sm">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-orange-500 font-bold hover:text-orange-400 transition"
                            >
                                Sign In
                            </Link>
                        </p>

                    </div>

                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    By creating an account, you can explore and book amazing events with Eventify.
                </p>

            </div>

        </div>
    );
};

export default Register;
