import React from 'react';
import { Link } from '@inertiajs/react';

export default function AdminDashboard({ 
    stats, 
    recentOrders, 
    topSellingPlants, 
    lowStockPlants, 
    monthlySales 
}) {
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
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="mt-2 text-gray-600">Welcome back! Here's what's happening with your store today.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-green-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Sales</p>
                                <p className="text-2xl font-bold text-gray-900">${parseFloat(stats.total_sales).toFixed(2)}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_orders}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-purple-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Users</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_users}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
                                <span className="text-2xl">??</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Plants</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_plants}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Pending Orders</h3>
                        <p className="text-3xl font-bold text-yellow-600">{stats.pending_orders}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Paid Orders</h3>
                        <p className="text-3xl font-bold text-green-600">{stats.paid_orders}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Shipped Orders</h3>
                        <p className="text-3xl font-bold text-blue-600">{stats.shipped_orders}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Orders */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                Order #{order.id}
                                            </p>
                                            <p className="text-sm text-gray-600">{order.user.name}</p>
                                            <p className="text-sm text-gray-600">
                                                ${parseFloat(order.total).toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status === 'paid' ? 'bg-green-100 text-green-800' :
                                                'bg-blue-100 text-blue-800'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="px-6 py-4 border-t border-gray-200">
                            <Link
                                href="/admin/orders"
                                className="text-sm font-medium text-green-600 hover:text-green-700"
                            >
                                View all orders ?
                            </Link>
                        </div>
                    </div>

                    {/* Top Selling Plants */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Top Selling Plants</h3>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {topSellingPlants.map((plant) => (
                                <div key={plant.id} className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{plant.name}</p>
                                            <p className="text-sm text-gray-600">{plant.category.name}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">
                                                {plant.total_sold || 0} sold
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                ${parseFloat(plant.price).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="px-6 py-4 border-t border-gray-200">
                            <Link
                                href="/admin/reports/products"
                                className="text-sm font-medium text-green-600 hover:text-green-700"
                            >
                                View product report ?
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Low Stock Alert */}
                {lowStockPlants.length > 0 && (
                    <div className="mt-8 bg-red-50 border border-red-200 rounded-lg">
                        <div className="px-6 py-4 border-b border-red-200">
                            <h3 className="text-lg font-medium text-red-900">Low Stock Alert</h3>
                            <p className="text-sm text-red-700">These plants need to be restocked soon</p>
                        </div>
                        <div className="divide-y divide-red-200">
                            {lowStockPlants.map((plant) => (
                                <div key={plant.id} className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-red-900">{plant.name}</p>
                                            <p className="text-sm text-red-700">{plant.category.name}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-red-900">
                                                {plant.stock} left
                                            </p>
                                            <Link
                                                href={`/admin/plants/${plant.id}/edit`}
                                                className="text-sm text-red-600 hover:text-red-700"
                                            >
                                                Update Stock
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Monthly Sales Chart */}
                {monthlySales.length > 0 && (
                    <div className="mt-8 bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Monthly Sales (Last 6 Months)</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {monthlySales.map((sale) => (
                                    <div key={`${sale.year}-${sale.month}`} className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                                            <span className="text-sm font-medium text-gray-900">
                                                {new Date(sale.year, sale.month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">
                                                ${parseFloat(sale.total_sales).toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                {sale.order_count} orders
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="px-6 py-4 border-t border-gray-200">
                            <Link
                                href="/admin/reports/sales"
                                className="text-sm font-medium text-green-600 hover:text-green-700"
                            >
                                View detailed sales report ?
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
