import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import api from '../services/api';
import { formatCurrency } from '../utils/currency';

const CheckoutForm = ({ product, onSuccess, onCancel }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);

        if (!stripe || !elements) {
            return;
        }

        try {
            // 1. Create PaymentIntent on Backend
            const { data: { clientSecret } } = await api.post('/payment/create-payment-intent', {
                amount: Math.round(product.price * 100), // Convert to cents/paise
                currency: 'inr',
                productId: product._id
            });

            // 2. Confirm Card Payment
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                    billing_details: {
                        name: 'WorkNest User',
                    },
                },
            });

            if (result.error) {
                setError(result.error.message);
                setProcessing(false);
            } else {
                if (result.paymentIntent.status === 'succeeded') {
                    onSuccess(result.paymentIntent);
                }
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
            setProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                <CardElement options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#ffffff',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#fa755a',
                            iconColor: '#fa755a',
                        },
                    },
                }} />
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <div className="flex space-x-3">
                <button
                    type="submit"
                    disabled={!stripe || processing}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 px-4 rounded-lg font-bold hover:from-orange-600 hover:to-red-700 disabled:opacity-50 transition-all"
                >
                    {processing ? 'Processing...' : `Pay ${formatCurrency(product.price)}`}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={processing}
                    className="px-4 py-2 border border-slate-600 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default CheckoutForm;
