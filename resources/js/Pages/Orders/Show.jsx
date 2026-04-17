import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function OrderShow({ order, auth }) {
    const [loading, setLoading] = useState(false);

    const downloadInvoice = () => {
        setLoading(true);
        window.open(`/orders/${order.id}/invoice`, '_blank');
        setLoading(false);
    };

    return (
        <AppLayout
            auth={auth}
            header={
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
                    <p className="mt-2 text-gray-600">Order #{order.id}</p>
                </div>
            }
        >
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Order Status */}
                <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Order Status</h2>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                order.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : order.status === 'paid'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-blue-100 text-blue-800'
                            }`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                        </div>
                        <div className="flex space-x-4">
                            <button
                                onClick={downloadInvoice}
                                disabled={loading}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Loading...' : 'Download Invoice'}
                            </button>
                            <Link
                                href="/plants"
                                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Order Details */}
                    <div className="lg:col-span-2">
                        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Order Number</p>
                                    <p className="font-medium">#{order.id}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Order Date</p>
                                    <p className="font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Customer</p>
                                    <p className="font-medium">{order.user.name}</p>
                                    <p className="text-sm text-gray-500">{order.user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Payment Status</p>
                                    <p className="font-medium capitalize">{order.status}</p>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
                            <div className="space-y-4">
                                {order.order_items.map((item) => (
                                    <div key={item.id} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
                                        <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                                            {item.plant.image_url ? (
                                                <img
                                                    src={item.plant.image_url}
                                                    alt={item.plant.name}
                                                    className="w-full h-full object-cover rounded-lg"
                                                />
                                            ) : (
                                                <span className="text-xl text-gray-400">??</span>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900">{item.plant.name}</h4>
                                            <p className="text-sm text-gray-600">{item.plant.category.name}</p>
                                            <p className="text-sm text-gray-500">{item.plant.description}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-600">
                                                ${parseFloat(item.plant.price).toFixed(2)} × {item.quantity}
                                            </p>
                                            <p className="font-semibold text-green-600">
                                                ${parseFloat(item.subtotal).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white shadow-lg rounded-lg p-6 sticky top-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                            
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium">${parseFloat(order.total).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium">Free</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tax</span>
                                    <span className="font-medium">Included</span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex justify-between">
                                        <span className="text-lg font-semibold">Total</span>
                                        <span className="text-xl font-bold text-green-600">
                                            ${parseFloat(order.total).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Actions */}
                            <div className="space-y-3">
                                <button
                                    onClick={downloadInvoice}
                                    disabled={loading}
                                    className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
                                >
                                    {loading ? 'Loading...' : 'Download Invoice'}
                                </button>
                                
                                <Link
                                    href="/orders"
                                    className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors text-center block"
                                >
                                    View All Orders
                                </Link>
                            </div>

                            {/* Thank You Message */}
                            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                <h4 className="text-sm font-medium text-green-900 mb-2">Thank you for your order!</h4>
                                <p className="text-sm text-green-700">
                                    We've received your order and will process it shortly. You'll receive an email confirmation with your order details.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
