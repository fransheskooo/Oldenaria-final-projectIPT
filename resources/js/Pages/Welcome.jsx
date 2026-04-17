import React from 'react';
import { Link } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Welcome({ auth }) {
    return (
        <AppLayout
            auth={auth}
            header={
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900">Welcome to Plant Garden Store</h1>
                    <p className="mt-2 text-lg text-gray-600">Bringing Nature to Your Home</p>
                </div>
            }
        >
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-green-400 to-green-600 text-white">
                <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Transform Your Space with Beautiful Plants
                        </h1>
                        <p className="text-xl mb-8">
                            Discover our curated collection of indoor and outdoor plants, perfect for every home and garden.
                        </p>
                        <div className="space-x-4">
                            <Link href="/plants" className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                Shop Plants
                            </Link>
                            <Link href="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
                        <p className="mt-2 text-lg text-gray-600">Find the perfect plants for your needs</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            <div className="bg-green-100 h-48 flex items-center justify-center">
                                <span className="text-6xl">???</span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">Indoor Plants</h3>
                                <p className="text-gray-600 mb-4">Perfect for brightening up your home and purifying the air.</p>
                                <Link href="/plants?category=1" className="text-green-600 font-semibold hover:text-green-700">
                                    Shop Indoor Plants ?
                                </Link>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            <div className="bg-blue-100 h-48 flex items-center justify-center">
                                <span className="text-6xl">???</span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">Outdoor Plants</h3>
                                <p className="text-gray-600 mb-4">Transform your garden with our beautiful outdoor collection.</p>
                                <Link href="/plants?category=2" className="text-green-600 font-semibold hover:text-green-700">
                                    Shop Outdoor Plants ?
                                </Link>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            <div className="bg-yellow-100 h-48 flex items-center justify-center">
                                <span className="text-6xl">???</span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">Succulents & Cacti</h3>
                                <p className="text-gray-600 mb-4">Low-maintenance plants perfect for busy plant lovers.</p>
                                <Link href="/plants?category=3" className="text-green-600 font-semibold hover:text-green-700">
                                    Shop Succulents ?
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Why Choose Plant Garden Store?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">??</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Quality Plants</h3>
                            <p className="text-gray-600">All our plants are carefully selected and nurtured to ensure they arrive healthy and ready to thrive.</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">??</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Expert Advice</h3>
                            <p className="text-gray-600">Get gardening tips and plant care advice from our experienced horticulturists.</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">??</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                            <p className="text-gray-600">Quick and safe delivery to your doorstep with our careful packaging process.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">What Our Customers Say</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">??</span>
                                ))}
                            </div>
                            <p className="text-gray-600 mb-4">"Amazing quality plants! They arrived in perfect condition and are thriving in my home."</p>
                            <p className="font-semibold">- Sarah J.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">??</span>
                                ))}
                            </div>
                            <p className="text-gray-600 mb-4">"Great selection and excellent customer service. My garden has never looked better!"</p>
                            <p className="font-semibold">- Mike R.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">??</span>
                                ))}
                            </div>
                            <p className="text-gray-600 mb-4">"Fast delivery and beautiful plants. I'll definitely be ordering again!"</p>
                            <p className="font-semibold">- Emily L.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-green-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Start Your Plant Journey?</h2>
                    <p className="text-xl mb-8">Browse our collection and find the perfect plants for your space.</p>
                    <Link href="/plants" className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                        Start Shopping Now
                    </Link>
                </div>
            </section>
        </AppLayout>
    );
}
