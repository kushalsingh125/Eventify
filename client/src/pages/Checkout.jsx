import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/axios';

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
            <div className="text-center mt-20">
                <p className="text-red-600 mb-4">Checkout details missing.</p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-gray-900 text-white px-5 py-2 rounded-lg"
                >
                    Back to Home
                </button>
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

navigate(result === 'success' ? '/payment-success' : '/payment-failed', {
    state: {
        event,
        payment: data.payment,
        bookingId
    }
});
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

    return (
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
            <p className="text-gray-500 mb-6">Demo payment — no real money will be charged.</p>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h2 className="font-bold text-lg">{event.title}</h2>
                <p className="text-gray-600 mt-1">Ticket price: ₹{event.ticketPrice}</p>
                <p className="text-xl font-bold mt-3">
                    Total: ₹{event.ticketPrice}
                </p>
            </div>

            <label className="block font-semibold mb-2">Payment method</label>
            <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 mb-6"
            >
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Wallet">Wallet</option>
            </select>

            {error && (
                <p className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
                    {error}
                </p>
            )}

            <button
                disabled={loading}
                onClick={() => handlePayment('success')}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg mb-3"
            >
                {loading ? 'Processing...' : 'Pay Now (Simulate Success)'}
            </button>

            <button
                disabled={loading}
                onClick={() => handlePayment('failed')}
                className="w-full bg-red-100 hover:bg-red-200 disabled:opacity-50 text-red-700 font-bold py-3 rounded-lg"
            >
                Simulate Failed Payment
            </button>
        </div>
    );
};

export default Checkout;