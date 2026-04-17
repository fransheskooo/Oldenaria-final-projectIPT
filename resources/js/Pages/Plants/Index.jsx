import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function PlantsIndex({ plants, categories, filters, auth }) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category || '');
    const [loading, setLoading] = useState(false);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleCategoryChange = (e) => {
        setSelectedCategory(e.target.value);
    };

    const applyFilters = () => {
        setLoading(true);
        
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (selectedCategory) params.append('category', selectedCategory);
        
        router.get(`/plants?${params.toString()}`, {}, {
            onFinish: () => setLoading(false),
            preserveState: true,
        });
    };

    const addToCart = (plantId, quantity = 1) => {
        router.post('/cart/add', {
            plant_id: plantId,
            quantity: quantity,
        }, {
            onSuccess: () => {
                // Show success message
                alert('Plant added to cart!');
            },
            onError: (errors) => {
                alert(errors.error || 'Failed to add plant to cart');
            },
        });
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            applyFilters();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm, selectedCategory]);

    return (
        <AppLayout
            auth={auth}
            header={
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Our Plants</h1>
                    <p className="mt-2 text-gray-600">Browse our collection of beautiful plants</p>
                </div>
            }
        >
            {/* Filters */}
            <div className="bg-white shadow rounded-lg p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Search Plants</label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearch}
                            placeholder="Search by name or description..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                        <select
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            <option value="">All Categories</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={applyFilters}
                            disabled={loading}
                            className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Searching...' : 'Apply Filters'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Plants Grid */}
            {plants.data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                    {plants.data.map((plant) => (
                        <div key={plant.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            {/* Plant Image */}
                            <div className="h-48 bg-gray-200 flex items-center justify-center">
                                {plant.image_url ? (
                                    <img
                                        src={plant.image_url}
                                        alt={plant.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="text-4xl text-gray-400">???</span>
                                )}
                            </div>
                            
                            {/* Plant Info */}
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-semibold text-gray-900">{plant.name}</h3>
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                        {plant.category.name}
                                    </span>
                                </div>
                                
                                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                    {plant.description}
                                </p>
                                
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-xl font-bold text-green-600">
                                        ${parseFloat(plant.price).toFixed(2)}
                                    </span>
                                    <span className={`text-sm ${plant.stock > 5 ? 'text-green-600' : plant.stock > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                                        {plant.stock > 0 ? `${plant.stock} in stock` : 'Out of stock'}
                                    </span>
                                </div>
                                
                                <div className="flex space-x-2">
                                    <Link
                                        href={`/plants/${plant.id}`}
                                        className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-md text-center hover:bg-gray-200 transition-colors text-sm"
                                    >
                                        View Details
                                    </Link>
                                    <button
                                        onClick={() => addToCart(plant.id)}
                                        disabled={plant.stock === 0}
                                        className={`flex-1 px-3 py-2 rounded-md text-sm transition-colors ${
                                            plant.stock === 0
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : 'bg-green-600 text-white hover:bg-green-700'
                                        }`}
                                    >
                                        {plant.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <span className="text-6xl text-gray-300">???</span>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No plants found</h3>
                    <p className="mt-2 text-gray-600">Try adjusting your search or filters</p>
                </div>
            )}

            {/* Pagination */}
            {plants.data.length > 0 && (
                <div className="flex justify-center">
                    <div className="flex space-x-2">
                        {plants.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-2 rounded-md text-sm ${
                                    link.active
                                        ? 'bg-green-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
