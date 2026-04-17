<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PlantController;
use Illuminate\Support\Facades\Route;

// Guest routes
Route::get('/', function () {
    return inertia('Welcome');
})->name('home');
Route::get('/plants', [PlantController::class, 'index'])->name('plants.index');
Route::get('/plants/{plant}', [PlantController::class, 'show'])->name('plants.show');

// Cart routes (guest accessible)
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/add', [CartController::class, 'add'])->name('cart.add');
Route::put('/cart/update', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/remove', [CartController::class, 'remove'])->name('cart.remove');
Route::delete('/cart/clear', [CartController::class, 'clear'])->name('cart.clear');
Route::get('/api/cart/count', [CartController::class, 'getCartCount'])->name('api.cart.count');
Route::post('/api/cart/validate', [CartController::class, 'validateCart'])->name('api.cart.validate');

// Authentication routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login')->middleware('guest');
Route::post('/login', [AuthController::class, 'login'])->middleware('guest');

Route::get('/register', [AuthController::class, 'showRegister'])->name('register')->middleware('guest');
Route::post('/register', [AuthController::class, 'register'])->middleware('guest');

Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');

// Protected routes (require authentication)
Route::middleware('auth')->group(function () {
    
    // User orders
    Route::get('/orders', [OrderController::class, 'userOrders'])->name('orders.index');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::get('/orders/{order}/invoice', [OrderController::class, 'generateInvoice'])->name('orders.invoice');
    
    // Checkout
    Route::get('/checkout', [CartController::class, 'checkout'])->name('checkout.index');
    
    // Admin base route redirect
    Route::get('/admin', function () {
        return redirect('/admin/dashboard');
    })->middleware('admin');

    // Admin routes (require admin role)
    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        
        // Dashboard
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
        
        // Plant management
        Route::get('/plants', [PlantController::class, 'index'])->name('plants.index.admin');
        Route::get('/plants/create', [PlantController::class, 'create'])->name('plants.create');
        Route::post('/plants', [PlantController::class, 'store'])->name('plants.store');
        Route::get('/plants/{plant}/edit', [PlantController::class, 'edit'])->name('plants.edit');
        Route::put('/plants/{plant}', [PlantController::class, 'update'])->name('plants.update');
        Route::delete('/plants/{plant}', [PlantController::class, 'destroy'])->name('plants.destroy');
        
        // Category management
        Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
        Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
        Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
        Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');
        
        // Order management
        Route::get('/orders', [OrderController::class, 'index'])->name('orders.index.admin');
        Route::put('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.update-status');
        
        // User management
        Route::get('/users', [AdminController::class, 'users'])->name('users.index');
        Route::put('/users/{user}/role', [AdminController::class, 'updateUserRole'])->name('users.update-role');
        
        // Reports
        Route::get('/reports/sales', [AdminController::class, 'salesReport'])->name('reports.sales');
        Route::get('/reports/products', [AdminController::class, 'productReport'])->name('reports.products');
    });
});

// API routes
Route::prefix('api')->group(function () {
    Route::get('/plants/{plant}', [PlantController::class, 'getPlantDetails'])->name('api.plants.show');
    Route::get('/categories', [CategoryController::class, 'getAllCategories'])->name('api.categories.index');
});
