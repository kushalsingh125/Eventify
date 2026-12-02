import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaTimesCircle } from 'react-icons/fa';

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
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border-t-8 border-red-500">
                <FaTimesCircle className="text-red-500 text-7xl mx-auto mb-6" />

                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                    Payment Failed
                </h1>

                <p className="text-gray-500 mb-6">
                    Your demo payment could not be completed. No real money was charged.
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
                    <div className="bg-red-50 rounded-xl p-4 mb-6">
                        <p className="text-sm text-red-700">Demo Transaction ID</p>
                        <p className="font-semibold text-red-900 break-all">
                            {payment.transactionId}
                        </p>
                    </div>
                )}

                <div className="space-y-3">
                    {bookingId && event && (
                        <button
                            onClick={handleRetry}
                            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl transition"
                        >
                            Retry Payment
                        </button>
                    )}

                    <Link
                        to="/"
                        className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-xl transition"
                    >
                        Return to Events
                    </Link>

                    <Link
                        to="/dashboard"
                        className="block w-full text-gray-600 hover:text-gray-900 font-semibold py-2"
                    >
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;