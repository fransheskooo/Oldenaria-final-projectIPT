import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';

export default function AdminPlantCreate({ categories }) {
    const [data, setData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category_id: '',
    });
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        
        if (name === 'image' && files[0]) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(files[0]);
            setData({ ...data, image: files[0] });
        } else {
            setData({ ...data, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setProcessing(true);

        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', data.description);
        formData.append('price', data.price);
        formData.append('stock', data.stock);
        formData.append('category_id', data.category_id);
        
        if (data.image) {
            formData.append('image', data.image);
        }

        router.post('/admin/plants', formData, {
            onSuccess: () => {
                // Redirect handled by Inertia
            },
            onError: (errors) => {
                setErrors(errors);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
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
                    <h1 className="text-3xl font-bold text-gray-900">Create New Plant</h1>
                    <p className="mt-2 text-gray-600">Add a new plant to your inventory</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Plant Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Plant Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        onChange={handleChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                            errors.name ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Enter plant name"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                    )}
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category *
                                    </label>
                                    <select
                                        name="category_id"
                                        value={data.category_id}
                                        onChange={handleChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                            errors.category_id ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category_id && (
                                        <p className="mt-1 text-sm text-red-600">{errors.category_id}</p>
                                    )}
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Price ($) *
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={data.price}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                            errors.price ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="0.00"
                                    />
                                    {errors.price && (
                                        <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                                    )}
                                </div>

                                {/* Stock */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Stock Quantity *
                                    </label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={data.stock}
                                        onChange={handleChange}
                                        min="0"
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                            errors.stock ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="0"
                                    />
                                    {errors.stock && (
                                        <p className="mt-1 text-sm text-red-600">{errors.stock}</p>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description *
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    rows="4"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                        errors.description ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                    placeholder="Enter plant description..."
                                />
                                {errors.description && (
                                    <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                                )}
                            </div>

                            {/* Image Upload */}
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Plant Image
                                </label>
                                <div className="flex items-center space-x-6">
                                    <div className="shrink-0">
                                        <img
                                            className="h-16 w-16 object-cover rounded-lg"
                                            src={imagePreview || 'https://via.placeholder.com/64x64?text=No+Image'}
                                            alt="Plant preview"
                                        />
                                    </div>
                                    <label className="block">
                                        <span className="sr-only">Choose plant image</span>
                                        <input
                                            type="file"
                                            name="image"
                                            onChange={handleChange}
                                            accept="image/*"
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                                        />
                                    </label>
                                </div>
                                {errors.image && (
                                    <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                )}
                                <p className="mt-2 text-sm text-gray-500">
                                    Upload a high-quality image of the plant (JPEG, PNG, JPG, GIF - Max 2MB)
                                </p>
                            </div>

                            {/* Form Actions */}
                            <div className="mt-8 flex justify-end space-x-4">
                                <Link
                                    href="/admin/plants"
                                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                >
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                                >
                                    {processing ? 'Creating...' : 'Create Plant'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Tips */}
                    <div className="lg:col-span-1">
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Tips for Adding Plants</h3>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-gray-900">Naming</h4>
                                    <p className="text-sm text-gray-600">
                                        Use clear, descriptive names that customers will recognize and search for.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Pricing</h4>
                                    <p className="text-sm text-gray-600">
                                        Research market prices for similar plants to stay competitive.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Images</h4>
                                    <p className="text-sm text-gray-600">
                                        High-quality images increase sales. Show the plant in good lighting.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Stock Management</h4>
                                    <p className="text-sm text-gray-600">
                                        Keep stock levels updated to avoid overselling items.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Total Categories</span>
                                    <span className="text-sm font-medium">{categories.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Active Plants</span>
                                    <span className="text-sm font-medium">--</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Low Stock Items</span>
                                    <span className="text-sm font-medium">--</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
