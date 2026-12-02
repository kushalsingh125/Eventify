import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const PaymentSuccess = () => {
    const { state } = useLocation();
    const event = state?.event;
    const payment = state?.payment;

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border-t-8 border-green-500">
                <FaCheckCircle className="text-green-500 text-7xl mx-auto mb-6" />

                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
                    Payment Successful!
                </h1>

                <p className="text-gray-500 mb-6">
                    Your demo payment was successful. No real money was charged.
                </p>

                {event && (
                    <div className="bg-gray-50 rounded-xl p-4 mb-4 text-left">
                        <p className="text-sm text-gray-500">Event</p>
                        <p className="font-bold text-gray-900">{event.title}</p>

                        <p className="text-sm text-gray-500 mt-3">Amount</p>
                        <p className="font-bold text-gray-900">₹{event.ticketPrice}</p>
                    </div>
                )}

                {payment?.transactionId && (
                    <div className="bg-green-50 rounded-xl p-4 mb-6">
                        <p className="text-sm text-green-700">Demo Transaction ID</p>
                        <p className="font-semibold text-green-900 break-all">
                            {payment.transactionId}
                        </p>
                    </div>
                )}

                <p className="text-gray-500 text-sm mb-6">
                    Your booking is confirmed. You can view your ticket in your dashboard.
                </p>

                <div className="space-y-3">
                    <Link
                        to="/dashboard"
                        className="block w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition"
                    >
                        View My Tickets
                    </Link>

                    <Link
                        to="/"
                        className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-xl transition"
                    >
                        Discover More Events
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;