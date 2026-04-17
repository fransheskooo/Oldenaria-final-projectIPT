import React from 'react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import CartIcon from '../../Components/CartIcon';

export default function AppLayout({ children, header, auth }) {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation Header */}
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            {/* Logo */}
                            <Link href="/" className="flex-shrink-0 flex items-center">
                                <span className="text-2xl font-bold text-green-600">Plant Garden Store</span>
                            </Link>

                            {/* Main Navigation */}
                            <div className="hidden md:ml-6 md:flex md:space-x-8">
                                <Link href="/" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Home
                                </Link>
                                <Link href="/plants" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Plants
                                </Link>
                                <Link href="/cart" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Cart
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Cart Icon */}
                            <CartIcon />

                            {/* Auth Links */}
                            <div className="hidden md:flex items-center space-x-4">
                                {auth?.user ? (
                                    <>
                                        <span className="text-gray-700 text-sm">
                                            Welcome, {auth.user.name}
                                        </span>
                                        {auth.user.role === 'admin' && (
                                            <Link href="/admin/dashboard" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                                Admin
                                            </Link>
                                        )}
                                        <Link href="/orders" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                            Orders
                                        </Link>
                                        <Link href="/logout" method="post" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                            Logout
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                            Login
                                        </Link>
                                        <Link href="/register" className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors">
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>

                            {/* Mobile menu button */}
                            <div className="md:hidden">
                                <button
                                    onClick={() => setShowMobileMenu(!showMobileMenu)}
                                    className="text-gray-700 hover:text-green-600 p-2"
                                >
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {showMobileMenu && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <Link href="/" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                Home
                            </Link>
                            <Link href="/plants" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                Plants
                            </Link>
                            <Link href="/cart" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                Cart
                            </Link>
                            {auth?.user ? (
                                <>
                                    <div className="border-t border-gray-200 pt-2 mt-2">
                                        <span className="block text-gray-700 px-3 py-2 text-sm">
                                            Welcome, {auth.user.name}
                                        </span>
                                        {auth.user.role === 'admin' && (
                                            <Link href="/admin/dashboard" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                                Admin
                                            </Link>
                                        )}
                                        <Link href="/orders" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                            Orders
                                        </Link>
                                        <Link href="/logout" method="post" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                            Logout
                                        </Link>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium">
                                        Login
                                    </Link>
                                    <Link href="/register" className="block bg-green-600 text-white px-3 py-2 rounded-md text-base font-medium">
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            {/* Header Section */}
            {header && (
                <header className="bg-white shadow">
                    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white mt-12">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Plant Garden Store</h3>
                            <p className="text-gray-300">Bringing nature to your home with quality plants and excellent service.</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><Link href="/plants" className="text-gray-300 hover:text-white transition-colors">Shop Plants</Link></li>
                                <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                                <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                            <p className="text-gray-300">123 Garden Lane</p>
                            <p className="text-gray-300">Green City, GC 12345</p>
                            <p className="text-gray-300">(555) 123-4567</p>
                            <p className="text-gray-300">info@plantgardenstore.com</p>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                        <p className="text-gray-300">&copy; {new Date().getFullYear()} Plant Garden Store. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
