import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';

export default function AdminProductReport({ 
    plants, 
    totalProducts, 
    totalStock, 
    totalSold, 
    totalRevenue, 
    filters 
}) {
    const [localFilters, setLocalFilters] = useState({
        category_id: filters.category_id || '',
        stock_level: filters.stock_level || '',
    });

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setLocalFilters(prev => ({ ...prev, [name]: value }));
    };

    const applyFilters = () => {
        router.get('/admin/reports/products', localFilters, { preserveState: true });
    };

    const downloadPDF = () => {
        router.get('/admin/reports/products', { ...localFilters, download: 1 });
    };

    const clearFilters = () => {
        setLocalFilters({
            category_id: '',
            stock_level: '',
        });
        router.get('/admin/reports/products', {});
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Admin Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href="/admin/dashboard" className="text-xl font-bold text-green-600">
                                Admin Dashboard
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/" className="text-gray-700 hover:text-green-600">
                                View Store
                            </Link>
                            <Link href="/logout" method="post" className="text-red-600 hover:text-red-700">
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Product Report</h1>
                            <p className="mt-2 text-gray-600">Analyze your product performance and inventory</p>
                        </div>
                        <div className="flex space-x-4">
                            <Link
                                href="/admin/reports/sales"
                                className="text-green-600 hover:text-green-700"
                            >
                                Sales Report
                            </Link>
                            <button
                                onClick={downloadPDF}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Products</p>
                                <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-green-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Stock</p>
                                <p className="text-2xl font-bold text-gray-900">{totalStock}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-purple-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Items Sold</p>
                                <p className="text-2xl font-bold text-gray-900">{totalSold}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                                <p className="text-2xl font-bold text-gray-900">${parseFloat(totalRevenue).toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white shadow rounded-lg p-6 mb-8">
                    <h3 className="text-lg font-semibold mb-4">Filter Report</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                            <select
                                name="category_id"
                                value={localFilters.category_id}
                                onChange={handleFilterChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="">All Categories</option>
                                {/* Categories would be passed from controller */}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Level</label>
                            <select
                                name="stock_level"
                                value={localFilters.stock_level}
                                onChange={handleFilterChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="">All Stock Levels</option>
                                <option value="in_stock">In Stock</option>
                                <option value="low_stock">Low Stock</option>
                                <option value="out_of_stock">Out of Stock</option>
                            </select>
                        </div>
                        <div className="flex items-end space-x-2">
                            <button
                                onClick={applyFilters}
                                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                            >
                                Apply Filters
                            </button>
                            <button
                                onClick={clearFilters}
                                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Product Details</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Plant Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Category
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Current Stock
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Total Sold
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Revenue
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {plants.map((plant) => (
                                    <tr key={plant.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    {plant.image_url ? (
                                                        <img
                                                            className="h-10 w-10 rounded-full object-cover"
                                                            src={plant.image_url}
                                                            alt={plant.name}
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                            <span className="text-gray-400">??</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        <Link
                                                            href={`/plants/${plant.id}`}
                                                            className="text-green-600 hover:text-green-700"
                                                        >
                                                            {plant.name}
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {plant.category.name}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            ${parseFloat(plant.price).toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`text-sm font-medium ${
                                                plant.stock > 5
                                                    ? 'text-green-600'
                                                    : plant.stock > 0
                                                    ? 'text-yellow-600'
                                                    : 'text-red-600'
                                            }`}>
                                                {plant.stock > 0 ? plant.stock : 'Out of stock'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {plant.total_sold || 0}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            ${parseFloat(plant.total_revenue || 0).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {plants.length === 0 && (
                        <div className="text-center py-12">
                            <div className="text-gray-400">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                            </div>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
                            <p className="mt-1 text-sm text-gray-500">No products match the current filter criteria.</p>
                        </div>
                    )}
                </div>

                {/* Low Stock Alert */}
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Alerts</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                            <h4 className="text-md font-medium text-yellow-900 mb-2">Low Stock Items</h4>
                            <p className="text-sm text-yellow-700 mb-4">Items that need to be restocked soon</p>
                            <div className="space-y-2">
                                {plants.filter(p => p.stock > 0 && p.stock <= 5).slice(0, 5).map(plant => (
                                    <div key={plant.id} className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-yellow-900">{plant.name}</span>
                                        <span className="text-sm text-yellow-700">{plant.stock} left</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                            <h4 className="text-md font-medium text-red-900 mb-2">Out of Stock</h4>
                            <p className="text-sm text-red-700 mb-4">Items that are currently unavailable</p>
                            <div className="space-y-2">
                                {plants.filter(p => p.stock === 0).slice(0, 5).map(plant => (
                                    <div key={plant.id} className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-red-900">{plant.name}</span>
                                        <Link
                                            href={`/admin/plants/${plant.id}/edit`}
                                            className="text-sm text-red-600 hover:text-red-700"
                                        >
                                            Update Stock
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back to Dashboard */}
                <div className="mt-8 text-center">
                    <Link
                        href="/admin/dashboard"
                        className="text-green-600 hover:text-green-700 font-medium"
                    >
                        Back to Dashboard
                    </Link>
                </div>
            </main>
        </div>
    );
}
