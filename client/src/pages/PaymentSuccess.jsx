
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FaCheckCircle,
    FaTicketAlt,
    FaArrowRight,
    FaHome,
    FaShieldAlt,
    FaReceipt
} from 'react-icons/fa';

const PaymentSuccess = () => {
    const { state } = useLocation();

    const event = state?.event;
    const payment = state?.payment;

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white flex items-center justify-center px-4 pt-28 pb-12">

            <div className="max-w-xl w-full">

                {/* Success Card */}
                <div className="bg-[#141416] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

                    {/* Top Section */}
                    <div className="relative px-6 sm:px-10 pt-10 pb-8 text-center overflow-hidden">

                        <div className="absolute w-64 h-64 bg-orange-500/10 blur-[100px] rounded-full top-0 left-1/2 -translate-x-1/2"></div>

                        <div className="relative">

                            <div className="w-24 h-24 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-7">
                                <FaCheckCircle className="text-orange-500 text-6xl" />
                            </div>

                            <p className="text-orange-500 text-xs font-bold tracking-[4px] uppercase mb-3">
                                Payment Completed
                            </p>

                            <h1 className="text-3xl sm:text-4xl font-black mb-4">
                                Booking <span className="text-orange-500">Confirmed!</span>
                            </h1>

                            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
                                Congratulations! Your payment was successful and your event ticket is ready.
                            </p>

                        </div>
                    </div>

                    {/* Event Details */}
                    {event && (
                        <div className="px-6 sm:px-10">

                            <div className="bg-[#1c1c20] border border-white/10 rounded-2xl p-5">

                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                        <FaTicketAlt className="text-lg" />
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-white">
                                            Event Details
                                        </h2>
                                        <p className="text-gray-500 text-xs">
                                            Your booked event
                                        </p>
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-white mb-5">
                                    {event.title}
                                </h3>

                                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">
                                        Amount Paid
                                    </span>

                                    <span className="text-2xl font-black text-orange-400">
                                        ₹{event.ticketPrice}
                                    </span>
                                </div>

                            </div>

                        </div>
                    )}

                    {/* Transaction Details */}
                    {payment?.transactionId && (
                        <div className="px-6 sm:px-10 mt-5">

                            <div className="bg-orange-500/5 border border-orange-500/20 rounded-2xl p-5">

                                <div className="flex items-center gap-3 mb-3">
                                    <FaReceipt className="text-orange-500 text-lg" />

                                    <p className="font-bold text-orange-400 text-sm">
                                        Demo Transaction Details
                                    </p>
                                </div>

                                <p className="text-gray-500 text-xs mb-2">
                                    Transaction ID
                                </p>

                                <p className="text-white text-sm font-semibold break-all">
                                    {payment.transactionId}
                                </p>

                            </div>

                        </div>
                    )}

                    {/* Demo Notice */}
                    <div className="px-6 sm:px-10 mt-5">
                        <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4">
                            <FaShieldAlt className="text-green-400 text-lg shrink-0" />

                            <p className="text-gray-400 text-xs leading-relaxed">
                                This was a simulated demo payment. No real money was charged. Your booking is confirmed.
                            </p>
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="p-6 sm:p-10">

                        <Link
                            to="/dashboard"
                            className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20"
                        >
                            <FaTicketAlt />
                            View My Tickets
                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/"
                            className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-bold py-4 rounded-xl mt-3 transition"
                        >
                            <FaHome />
                            Discover More Events
                        </Link>

                    </div>

                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    Thank you for choosing Eventify ❤️
                </p>

            </div>

        </div>
    );
};

export default PaymentSuccess;
