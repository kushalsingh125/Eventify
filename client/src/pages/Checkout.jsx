
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaTicketAlt,
    FaCreditCard,
    FaWallet,
    FaMobileAlt,
    FaLock,
    FaCheckCircle,
    FaTimesCircle,
    FaArrowLeft,
    FaShieldAlt,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaSpinner
} from 'react-icons/fa';

const Checkout = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const bookingId = state?.bookingId;
    const event = state?.event;

    const [paymentMethod, setPaymentMethod] = useState('UPI');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!bookingId || !event) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4">
                <div className="bg-[#141416] border border-white/10 rounded-3xl p-8 text-center max-w-md w-full">
                    <FaTicketAlt className="text-orange-500 text-5xl mx-auto mb-5" />
                    <h2 className="text-2xl font-black text-white mb-3">
                        Checkout Details Missing
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Please select an event and start the booking process again.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const handlePayment = async (result) => {
        setLoading(true);
        setError('');

        try {
            const { data } = await api.post('/bookings/fake-payment', {
                bookingId,
                paymentMethod,
                result
            });

            navigate(
                result === 'success' ? '/payment-success' : '/payment-failed',
                {
                    state: {
                        event,
                        payment: data.payment,
                        bookingId
                    }
                }
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Payment could not be processed'
            );
        } finally {
            setLoading(false);
        }
    };

    const paymentOptions = [
        {
            value: 'UPI',
            label: 'UPI',
            description: 'Pay using UPI',
            icon: <FaMobileAlt />
        },
        {
            value: 'Card',
            label: 'Card',
            description: 'Credit / Debit Card',
            icon: <FaCreditCard />
        },
        {
            value: 'Wallet',
            label: 'Wallet',
            description: 'Digital Wallet',
            icon: <FaWallet />
        }
    ];

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white pt-28 pb-16 px-4 sm:px-6">

            <div className="max-w-6xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-orange-400 transition mb-8 text-sm font-semibold"
                >
                    <FaArrowLeft />
                    Back
                </button>

                {/* Heading */}
                <div className="mb-10">
                    <p className="text-orange-500 text-xs font-bold tracking-[3px] uppercase mb-3">
                        Almost There
                    </p>

                    <h1 className="text-3xl sm:text-5xl font-black mb-3">
                        Complete Your <span className="text-orange-500">Booking</span>
                    </h1>

                    <p className="text-gray-400 text-sm sm:text-base">
                        Review your event details and choose a payment method.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

                    {/* Payment Section */}
                    <div className="lg:col-span-3">

                        <div className="bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-8">

                            <div className="flex items-center gap-3 mb-7">
                                <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl">
                                    <FaCreditCard />
                                </div>

                                <div>
                                    <h2 className="text-xl font-black">
                                        Payment Method
                                    </h2>
                                    <p className="text-gray-500 text-xs mt-1">
                                        Select your preferred payment option
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-8">

                                {paymentOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => setPaymentMethod(option.value)}
                                        disabled={loading}
                                        className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                                            paymentMethod === option.value
                                                ? 'border-orange-500 bg-orange-500/10'
                                                : 'border-white/10 bg-[#1c1c20] hover:border-white/20'
                                        }`}
                                    >

                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                                                paymentMethod === option.value
                                                    ? 'bg-orange-500 text-white'
                                                    : 'bg-white/5 text-gray-400'
                                            }`}>
                                                {option.icon}
                                            </div>

                                            <div className="text-left">
                                                <p className="font-bold text-white">
                                                    {option.label}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {option.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                            paymentMethod === option.value
                                                ? 'border-orange-500'
                                                : 'border-gray-600'
                                        }`}>
                                            {paymentMethod === option.value && (
                                                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>
                                            )}
                                        </div>

                                    </button>
                                ))}

                            </div>

                            {/* Demo Notice */}
                            <div className="bg-orange-500/5 border border-orange-500/20 rounded-2xl p-4 mb-7">
                                <div className="flex gap-3">
                                    <FaShieldAlt className="text-orange-500 text-xl shrink-0 mt-1" />
                                    <div>
                                        <h3 className="text-orange-400 font-bold text-sm mb-1">
                                            Demo Payment Mode
                                        </h3>
                                        <p className="text-gray-400 text-xs leading-relaxed">
                                            This is a simulated payment system. No real money will be charged. You can test both successful and failed payment scenarios.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-5 text-sm">
                                    {error}
                                </div>
                            )}

                            {/* Payment Buttons */}
                            <div className="space-y-3">

                                <button
                                    disabled={loading}
                                    onClick={() => handlePayment('success')}
                                    className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20"
                                >
                                    {loading ? (
                                        <>
                                            <FaSpinner className="animate-spin" />
                                            Processing Payment...
                                        </>
                                    ) : (
                                        <>
                                            <FaCheckCircle />
                                            Pay Now (Simulate Success)
                                        </>
                                    )}
                                </button>

                                <button
                                    disabled={loading}
                                    onClick={() => handlePayment('failed')}
                                    className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 disabled:opacity-50 text-gray-300 hover:text-red-400 font-bold py-4 rounded-xl transition"
                                >
                                    <FaTimesCircle />
                                    Simulate Failed Payment
                                </button>

                            </div>

                            <div className="flex items-center justify-center gap-2 text-gray-600 text-xs mt-6">
                                <FaLock />
                                Secure Demo Checkout
                            </div>

                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-2">

                        <div className="bg-[#141416] border border-white/10 rounded-3xl p-6 sm:p-7 lg:sticky lg:top-28">

                            <p className="text-orange-500 text-xs font-bold tracking-[3px] uppercase mb-3">
                                Your Order
                            </p>

                            <h2 className="text-2xl font-black mb-6">
                                Order Summary
                            </h2>

                            {/* Event Image */}
                            <div className="h-44 rounded-2xl overflow-hidden bg-[#222] mb-5">
                                {event.image ? (
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-orange-500 text-4xl">
                                        <FaTicketAlt />
                                    </div>
                                )}
                            </div>

                            <h3 className="text-xl font-black mb-4">
                                {event.title}
                            </h3>

                            <div className="space-y-4 text-sm text-gray-400 mb-7">

                                <div className="flex items-center gap-3">
                                    <FaCalendarAlt className="text-orange-500 shrink-0" />
                                    <span>
                                        {event.date
                                            ? new Date(event.date).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric'
                                            })
                                            : 'Date unavailable'
                                        }
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaMapMarkerAlt className="text-orange-500 shrink-0" />
                                    <span>{event.location || 'Location unavailable'}</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaTicketAlt className="text-orange-500 shrink-0" />
                                    <span>{event.category || 'Event Ticket'}</span>
                                </div>

                            </div>

                            <div className="border-t border-white/10 pt-5 space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Ticket Price</span>
                                    <span className="font-bold text-white">
                                        ₹{event.ticketPrice}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Quantity</span>
                                    <span className="font-bold text-white">1</span>
                                </div>

                                <div className="border-t border-white/10 pt-5 flex justify-between items-center">
                                    <span className="text-gray-300 font-bold">
                                        Total Amount
                                    </span>

                                    <span className="text-3xl font-black text-orange-400">
                                        ₹{event.ticketPrice}
                                    </span>
                                </div>

                            </div>

                            <div className="mt-6 bg-green-500/10 border border-green-500/20 rounded-xl p-3 flex items-center gap-3">
                                <FaShieldAlt className="text-green-400 text-lg shrink-0" />
                                <p className="text-green-400 text-xs font-semibold">
                                    Your booking details are protected.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Checkout;
