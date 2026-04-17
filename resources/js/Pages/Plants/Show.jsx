import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function PlantShow({ plant, relatedPlants, auth }) {
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    const addToCart = () => {
        setLoading(true);
        
        router.post('/cart/add', {
            plant_id: plant.id,
            quantity: quantity,
        }, {
            onSuccess: () => {
                alert('Plant added to cart!');
                setLoading(false);
            },
            onError: (errors) => {
                alert(errors.error || 'Failed to add plant to cart');
                setLoading(false);
            },
        });
    };

    const incrementQuantity = () => {
        if (quantity < plant.stock) {
            setQuantity(quantity + 1);
        }
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    return (
        <AppLayout
            auth={auth}
            header={
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{plant.name}</h1>
                    <p className="mt-2 text-gray-600">
                        <Link href="/plants" className="text-green-600 hover:text-green-700">
                            Plants
                        </Link>
                        {' > '}
                        {plant.name}
                    </p>
                </div>
            }
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                        {plant.image_url ? (
                            <img
                                src={plant.image_url}
                                alt={plant.name}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        ) : (
                            <span className="text-8xl text-gray-400">???</span>
                        )}
                    </div>
                </div>

                {/* Product Details */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="mb-4">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            {plant.category.name}
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{plant.name}</h2>
                    
                    <div className="mb-6">
                        <span className="text-3xl font-bold text-green-600">
                            ${parseFloat(plant.price).toFixed(2)}
                        </span>
                    </div>

                    <div className="mb-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            plant.stock > 5
                                ? 'bg-green-100 text-green-800'
                                : plant.stock > 0
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                        }`}>
                            {plant.stock > 0 ? `${plant.stock} in stock` : 'Out of stock'}
                        </span>
                    </div>

                    <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-2">Description</h3>
                        <p className="text-gray-600 leading-relaxed">{plant.description}</p>
                    </div>

                    {/* Quantity Selector and Add to Cart */}
                    <div className="border-t pt-6">
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={decrementQuantity}
                                    disabled={quantity <= 1}
                                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="text-xl">-</span>
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, Math.min(plant.stock, parseInt(e.target.value) || 1)))}
                                    min="1"
                                    max={plant.stock}
                                    className="w-20 text-center border border-gray-300 rounded-md px-2 py-1"
                                />
                                <button
                                    onClick={incrementQuantity}
                                    disabled={quantity >= plant.stock}
                                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="text-xl">+</span>
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={addToCart}
                            disabled={plant.stock === 0 || loading}
                            className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                                plant.stock === 0
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : loading
                                    ? 'bg-gray-400 text-white cursor-wait'
                                    : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                        >
                            {loading ? 'Adding...' : plant.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>

                        <div className="mt-4 text-center">
                            <Link href="/cart" className="text-green-600 hover:text-green-700 text-sm">
                                View Cart
                            </Link>
                        </div>
                    </div>

                    {/* Plant Care Tips */}
                    <div className="border-t pt-6 mt-6">
                        <h3 className="text-lg font-semibold mb-3">Plant Care Tips</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                                <span className="mr-2">??</span>
                                <span>Water when top inch of soil is dry</span>
                            </div>
                            <div className="flex items-center">
                                <span className="mr-2">??</span>
                                <span>Place in bright, indirect light</span>
                            </div>
                            <div className="flex items-center">
                                <span className="mr-2">??</span>
                                <span>Maintain moderate humidity</span>
                            </div>
                            <div className="flex items-center">
                                <span className="mr-2">??</span>
                                <span>Fertilize monthly during growing season</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Plants */}
            {relatedPlants.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Plants</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedPlants.map((relatedPlant) => (
                            <div key={relatedPlant.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="h-32 bg-gray-200 flex items-center justify-center">
                                    {relatedPlant.image_url ? (
                                        <img
                                            src={relatedPlant.image_url}
                                            alt={relatedPlant.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-3xl text-gray-400">???</span>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-1">{relatedPlant.name}</h3>
                                    <p className="text-green-600 font-bold mb-2">
                                        ${parseFloat(relatedPlant.price).toFixed(2)}
                                    </p>
                                    <div className="flex space-x-2">
                                        <Link
                                            href={`/plants/${relatedPlant.id}`}
                                            className="flex-1 bg-gray-100 text-gray-700 px-2 py-1 rounded text-center hover:bg-gray-200 transition-colors text-sm"
                                        >
                                            View
                                        </Link>
                                        <button
                                            onClick={() => {
                                                router.post('/cart/add', {
                                                    plant_id: relatedPlant.id,
                                                    quantity: 1,
                                                }, {
                                                    onSuccess: () => alert('Plant added to cart!'),
                                                    onError: () => alert('Failed to add plant to cart'),
                                                });
                                            }}
                                            disabled={relatedPlant.stock === 0}
                                            className={`flex-1 px-2 py-1 rounded text-sm transition-colors ${
                                                relatedPlant.stock === 0
                                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                    : 'bg-green-600 text-white hover:bg-green-700'
                                            }`}
                                        >
                                            {relatedPlant.stock === 0 ? 'Out' : 'Add'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
