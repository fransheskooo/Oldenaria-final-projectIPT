import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function CheckoutIndex({ auth, cartItems, total }) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const placeOrder = () => {
        setProcessing(true);
        setErrors({});

        // Prepare order items
        const orderItems = (cartItems || []).map(item => ({
            plant_id: item.plant.id,
            quantity: item.quantity
        }));

        const proceedToCheckout = () => {
            // Directly place order - cart validation is handled in OrderController
            router.post('/orders', {
                items: orderItems
            }, {
                onSuccess: (page) => {
                    // Redirect to order confirmation
                    router.visit(`/orders/${page.props.order.id}`);
                },
                onError: (errors) => {
                    setErrors(errors);
                    setProcessing(false);
                },
                onFinish: () => {
                    setProcessing(false);
                }
            });
        };

        proceedToCheckout();
    };

    
    if (!cartItems || cartItems.length === 0) {
        return (
            <AppLayout auth={auth} header={<h1 className="text-3xl font-bold text-gray-900">Checkout</h1>}>
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 mb-6">Add some plants to your cart before checkout.</p>
                    <Link
                        href="/plants"
                        className="bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition-colors inline-block"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout
            auth={auth}
            header={
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
                    <p className="mt-2 text-gray-600">Complete your order</p>
                </div>
            }
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Checkout Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                        
                        <div className="space-y-4 mb-6">
                            {cartItems && cartItems.map((item) => (
                                <div key={item.plant.id} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                                        {item.plant.image_url ? (
                                            <img
                                                src={item.plant.image_url}
                                                alt={item.plant.name}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        ) : (
                                            <span className="text-xl text-gray-400">???</span>
                                        )}
                                    </div>
                                    
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">{item.plant.name}</h3>
                                        <p className="text-sm text-gray-600">{item.plant.category.name}</p>
                                        <p className="text-sm text-gray-500">
                                            ${parseFloat(item.plant.price).toFixed(2)} × {item.quantity}
                                        </p>
                                    </div>
                                    
                                    <div className="text-right">
                                        <p className="font-semibold text-green-600">
                                            ${parseFloat(item.subtotal).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-semibold">Total Amount:</span>
                                <span className="text-2xl font-bold text-green-600">
                                    ${parseFloat(total).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                        
                        <div className="space-y-3">
                            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                                <input type="radio" name="payment" value="credit_card" className="mr-3" defaultChecked />
                                <div>
                                    <div className="font-medium">Credit Card</div>
                                    <div className="text-sm text-gray-600">Pay with Visa, Mastercard, or Amex</div>
                                </div>
                            </label>
                            
                            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                                <input type="radio" name="payment" value="paypal" className="mr-3" />
                                <div>
                                    <div className="font-medium">PayPal</div>
                                    <div className="text-sm text-gray-600">Pay with your PayPal account</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Billing Information */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-lg font-semibold mb-4">Billing Information</h2>
                        
                        <div className="text-sm text-gray-600 mb-4">
                            Your order will be billed to your account email. You can update your billing information in your profile settings.
                        </div>
                        
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Order will be processed and shipped to:</p>
                            <p className="font-medium mt-1">Your registered account address</p>
                        </div>
                    </div>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
                        <h2 className="text-lg font-semibold mb-4">Order Details</h2>
                        
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">${parseFloat(total).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="font-medium text-green-600">Free</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Tax</span>
                                <span className="font-medium">Calculated at checkout</span>
                            </div>
                            <div className="border-t pt-3">
                                <div className="flex justify-between">
                                    <span className="text-lg font-semibold">Total</span>
                                    <span className="text-xl font-bold text-green-600">
                                        ${parseFloat(total).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {errors.error && (
                            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                                {errors.error}
                            </div>
                        )}

                        <button
                            onClick={placeOrder}
                            disabled={processing}
                            className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                                processing
                                    ? 'bg-gray-400 text-white cursor-wait'
                                    : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                        >
                            {processing ? 'Processing...' : 'Place Order'}
                        </button>

                        <div className="mt-4">
                            <Link
                                href="/cart"
                                className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-md font-medium hover:bg-gray-200 transition-colors text-center block"
                            >
                                Back to Cart
                            </Link>
                        </div>

                        {/* Security Info */}
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center mb-2">
                                <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-sm font-medium text-gray-700">Secure Checkout</span>
                            </div>
                            <p className="text-xs text-gray-600">
                                Your payment information is encrypted and secure. We never store your credit card details.
                            </p>
                        </div>

                        {/* Return Policy */}
                        <div className="mt-4 text-center">
                            <p className="text-xs text-gray-500">
                                30-day return policy on all plants
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
