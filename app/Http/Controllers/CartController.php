<?php

namespace App\Http\Controllers;

use App\Models\Plant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display the shopping cart.
     */
    public function index()
    {
        $cart = Session::get('cart', []);
        $cartItems = [];
        $total = 0;

        foreach ($cart as $plantId => $quantity) {
            $plant = Plant::with('category')->find($plantId);
            
            if ($plant) {
                $subtotal = $plant->price * $quantity;
                $total += $subtotal;
                
                $cartItems[] = [
                    'plant' => $plant,
                    'quantity' => $quantity,
                    'subtotal' => $subtotal,
                ];
            }
        }

        return Inertia::render('Cart/Index', [
            'cartItems' => $cartItems,
            'total' => $total,
        ]);
    }

    /**
     * Show checkout page with cart data.
     */
    public function checkout()
    {
        $cart = Session::get('cart', []);
        $cartItems = [];
        $total = 0;

        foreach ($cart as $plantId => $quantity) {
            $plant = Plant::with('category')->find($plantId);
            
            if ($plant) {
                $subtotal = $plant->price * $quantity;
                $total += $subtotal;
                
                $cartItems[] = [
                    'plant' => $plant,
                    'quantity' => $quantity,
                    'subtotal' => $subtotal,
                ];
            }
        }

        return Inertia::render('Checkout/Index', [
            'cartItems' => $cartItems,
            'total' => $total,
        ]);
    }

    /**
     * Add item to cart.
     */
    public function add(Request $request)
    {
        $validated = $request->validate([
            'plant_id' => 'required|exists:plants,id',
            'quantity' => 'required|integer|min:1|max:10',
        ]);

        $plant = Plant::findOrFail($validated['plant_id']);

        if ($plant->stock < $validated['quantity']) {
            return back()->with('error', "Not enough stock. Available: {$plant->stock}");
        }

        $cart = Session::get('cart', []);
        
        if (isset($cart[$validated['plant_id']])) {
            $newQuantity = $cart[$validated['plant_id']] + $validated['quantity'];
            
            if ($plant->stock < $newQuantity) {
                return back()->with('error', "Not enough stock. Available: {$plant->stock}");
            }
            
            $cart[$validated['plant_id']] = $newQuantity;
        } else {
            $cart[$validated['plant_id']] = $validated['quantity'];
        }

        Session::put('cart', $cart);

        return back()->with('success', 'Item added to cart!');
    }

    /**
     * Update cart item quantity.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'plant_id' => 'required|exists:plants,id',
            'quantity' => 'required|integer|min:1|max:10',
        ]);

        $plant = Plant::findOrFail($validated['plant_id']);

        if ($plant->stock < $validated['quantity']) {
            return back()->with('error', "Not enough stock. Available: {$plant->stock}");
        }

        $cart = Session::get('cart', []);
        $cart[$validated['plant_id']] = $validated['quantity'];
        Session::put('cart', $cart);

        return back()->with('success', 'Cart updated!');
    }

    /**
     * Remove item from cart.
     */
    public function remove(Request $request)
    {
        $validated = $request->validate([
            'plant_id' => 'required|exists:plants,id',
        ]);

        $cart = Session::get('cart', []);
        unset($cart[$validated['plant_id']]);
        Session::put('cart', $cart);

        return back()->with('success', 'Item removed from cart!');
    }

    /**
     * Clear entire cart.
     */
    public function clear()
    {
        Session::forget('cart');
        return back()->with('success', 'Cart cleared!');
    }

    /**
     * Get cart count for header display.
     */
    public function getCartCount()
    {
        $cart = Session::get('cart', []);
        $count = array_sum($cart);
        
        return response()->json(['count' => $count]);
    }

    /**
     * Validate cart items before checkout.
     */
    public function validateCart()
    {
        $cart = Session::get('cart', []);
        $errors = [];

        foreach ($cart as $plantId => $quantity) {
            $plant = Plant::find($plantId);
            
            if (!$plant) {
                $errors[] = "Plant with ID {$plantId} no longer exists.";
                continue;
            }

            if ($plant->stock < $quantity) {
                $errors[] = "Not enough stock for {$plant->name}. Available: {$plant->stock}, Requested: {$quantity}";
            }
        }

        if (empty($errors)) {
            return Inertia::render('Checkout/Index', ['valid' => true]);
        }

        return Inertia::render('Checkout/Index', ['valid' => false, 'errors' => $errors]);
    }
}
