
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaTimesCircle,
    FaTicketAlt,
    FaArrowRight,
    FaHome,
    FaRedo,
    FaReceipt,
    FaShieldAlt,
    FaExclamationTriangle
} from 'react-icons/fa';

const PaymentFailed = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const event = state?.event;
    const payment = state?.payment;
    const bookingId = state?.bookingId;

    const handleRetry = () => {
        navigate('/checkout', {
            state: {
                bookingId,
                event
            }
        });
    };

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white flex items-center justify-center px-4 pt-28 pb-12">

            <div className="max-w-xl w-full">

                <div className="bg-[#141416] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

                    {/* Failed Header */}
                    <div className="relative px-6 sm:px-10 pt-10 pb-8 text-center overflow-hidden">

                        <div className="absolute w-64 h-64 bg-red-500/10 blur-[100px] rounded-full top-0 left-1/2 -translate-x-1/2"></div>

                        <div className="relative">

                            <div className="w-24 h-24 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-7">
                                <FaTimesCircle className="text-red-500 text-6xl" />
                            </div>

                            <p className="text-red-400 text-xs font-bold tracking-[4px] uppercase mb-3">
                                Transaction Unsuccessful
                            </p>

                            <h1 className="text-3xl sm:text-4xl font-black mb-4">
                                Payment <span className="text-red-500">Failed!</span>
                            </h1>

                            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
                                We couldn't complete your payment. Don't worry, you can try again to confirm your booking.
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
                                            Your selected event
                                        </p>
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-white mb-5">
                                    {event.title}
                                </h3>

                                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">
                                        Amount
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

                            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">

                                <div className="flex items-center gap-3 mb-3">
                                    <FaReceipt className="text-red-400 text-lg" />

                                    <p className="font-bold text-red-400 text-sm">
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

                    {/* Information */}
                    <div className="px-6 sm:px-10 mt-5">

                        <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                            <FaExclamationTriangle className="text-yellow-500 text-lg shrink-0 mt-0.5" />

                            <p className="text-gray-400 text-xs leading-relaxed">
                                This was a simulated demo payment. No real money was charged. Please retry the payment if you want to complete your booking.
                            </p>
                        </div>

                    </div>

                    {/* Action Buttons */}
                    <div className="p-6 sm:p-10">

                        {bookingId && event && (
                            <button
                                onClick={handleRetry}
                                className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20"
                            >
                                <FaRedo />
                                Retry Payment
                                <FaArrowRight />
                            </button>
                        )}

                        <Link
                            to="/"
                            className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-bold py-4 rounded-xl mt-3 transition"
                        >
                            <FaHome />
                            Return to Events
                        </Link>

                        <Link
                            to="/dashboard"
                            className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-orange-400 font-semibold py-4 transition text-sm"
                        >
                            <FaTicketAlt />
                            Go to Dashboard
                        </Link>

                    </div>

                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    Need help? Visit your Eventify dashboard.
                </p>

            </div>

        </div>
    );
};

export default PaymentFailed;
