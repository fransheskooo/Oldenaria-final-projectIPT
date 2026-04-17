import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function CartIndex({ cartItems, total, auth }) {
    const [loading, setLoading] = useState({});

    const updateQuantity = (plantId, quantity) => {
        setLoading(prev => ({ ...prev, [plantId]: true }));
        
        router.put('/cart/update', {
            plant_id: plantId,
            quantity: quantity,
        }, {
            onSuccess: () => {
                setLoading(prev => ({ ...prev, [plantId]: false }));
            },
            onError: (errors) => {
                alert(errors.error || 'Failed to update cart');
                setLoading(prev => ({ ...prev, [plantId]: false }));
            },
        });
    };

    const removeItem = (plantId) => {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            router.delete('/cart/remove', {
                data: { plant_id: plantId },
                onSuccess: () => {
                    // Cart updated automatically
                },
                onError: (errors) => {
                    alert(errors.error || 'Failed to remove item');
                },
            });
        }
    };

    const clearCart = () => {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            router.delete('/cart/clear', {
                onSuccess: () => {
                    // Cart cleared automatically
                },
                onError: (errors) => {
                    alert(errors.error || 'Failed to clear cart');
                },
            });
        }
    };

    const proceedToCheckout = () => {
        // Validate cart before checkout
        router.post('/api/cart/validate', {}, {
            onSuccess: (response) => {
                if (response.props.valid) {
                    router.get('/checkout');
                } else {
                    alert('Cart validation failed: ' + response.props.errors.join(', '));
                }
            },
            onError: (errors) => {
                alert('Failed to validate cart');
            },
        });
    };

    return (
        <AppLayout
            auth={auth}
            header={
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="mt-2 text-gray-600">Review your items before checkout</p>
                </div>
            }
        >
            {cartItems.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-lg">
                            <div className="p-6 border-b">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-lg font-semibold">Cart Items ({cartItems.length})</h2>
                                    <button
                                        onClick={clearCart}
                                        className="text-red-600 hover:text-red-700 text-sm"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>
                            
                            <div className="divide-y">
                                {cartItems.map((item) => (
                                    <div key={item.plant.id} className="p-6">
                                        <div className="flex items-center space-x-4">
                                            {/* Product Image */}
                                            <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                                                {item.plant.image_url ? (
                                                    <img
                                                        src={item.plant.image_url}
                                                        alt={item.plant.name}
                                                        className="w-full h-full object-cover rounded-lg"
                                                    />
                                                ) : (
                                                    <span className="text-2xl text-gray-400">???</span>
                                                )}
                                            </div>
                                            
                                            {/* Product Details */}
                                            <div className="flex-1">
                                                <div className="flex justify-between">
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-gray-900">
                                                            <Link href={`/plants/${item.plant.id}`} className="hover:text-green-600">
                                                                {item.plant.name}
                                                            </Link>
                                                        </h3>
                                                        <p className="text-sm text-gray-600">{item.plant.category.name}</p>
                                                        <p className="text-sm text-gray-500 mt-1">{item.plant.description}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeItem(item.plant.id)}
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                                
                                                <div className="flex justify-between items-center mt-4">
                                                    <div className="flex items-center space-x-3">
                                                        <label className="text-sm text-gray-600">Qty:</label>
                                                        <div className="flex items-center space-x-2">
                                                            <button
                                                                onClick={() => updateQuantity(item.plant.id, item.quantity - 1)}
                                                                disabled={item.quantity <= 1 || loading[item.plant.id]}
                                                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                                            >
                                                                <span className="text-sm">-</span>
                                                            </button>
                                                            <input
                                                                type="number"
                                                                value={item.quantity}
                                                                onChange={(e) => {
                                                                    const newQty = parseInt(e.target.value) || 1;
                                                                    if (newQty >= 1 && newQty <= item.plant.stock) {
                                                                        updateQuantity(item.plant.id, newQty);
                                                                    }
                                                                }}
                                                                min="1"
                                                                max={item.plant.stock}
                                                                className="w-16 text-center border border-gray-300 rounded px-2 py-1"
                                                                disabled={loading[item.plant.id]}
                                                            />
                                                            <button
                                                                onClick={() => updateQuantity(item.plant.id, item.quantity + 1)}
                                                                disabled={item.quantity >= item.plant.stock || loading[item.plant.id]}
                                                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                                            >
                                                                <span className="text-sm">+</span>
                                                            </button>
                                                        </div>
                                                        {item.quantity > item.plant.stock && (
                                                            <span className="text-red-600 text-xs ml-2">
                                                                Only {item.plant.stock} available
                                                            </span>
                                                        )}
                                                    </div>
                                                    
                                                    <div className="text-right">
                                                        <p className="text-sm text-gray-600">
                                                            ${parseFloat(item.plant.price).toFixed(2)} × {item.quantity}
                                                        </p>
                                                        <p className="text-lg font-semibold text-green-600">
                                                            ${parseFloat(item.subtotal).toFixed(2)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
                            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                            
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium">${parseFloat(total).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium">Free</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tax</span>
                                    <span className="font-medium">Calculated at checkout</span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex justify-between">
                                        <span className="text-lg font-semibold">Total</span>
                                        <span className="text-lg font-bold text-green-600">
                                            ${parseFloat(total).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={proceedToCheckout}
                                    className="w-full bg-green-600 text-white py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
                                >
                                    Proceed to Checkout
                                </button>
                                
                                <Link
                                    href="/plants"
                                    className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-md font-medium hover:bg-gray-200 transition-colors text-center block"
                                >
                                    Continue Shopping
                                </Link>
                            </div>

                            {/* Security Badge */}
                            <div className="mt-6 text-center">
                                <div className="flex items-center justify-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    Secure Checkout
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 mb-6">Looks like you haven't added any plants to your cart yet.</p>
                    
                    <Link
                        href="/plants"
                        className="bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition-colors inline-block"
                    >
                        Start Shopping
                    </Link>
                </div>
            )}
        </AppLayout>
    );
}
