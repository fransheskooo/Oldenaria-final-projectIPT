<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Plant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $orders = Order::with('user', 'orderItems.plant')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Store a newly created order in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'items' => 'required|array',
            'items.*.plant_id' => 'required|exists:plants,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $user = Auth::user();
        $total = 0;
        $orderItems = [];

        // Calculate total and validate stock
        foreach ($validated['items'] as $item) {
            $plant = Plant::findOrFail($item['plant_id']);
            
            if ($plant->stock < $item['quantity']) {
                return back()->with('error', "Not enough stock for {$plant->name}. Available: {$plant->stock}");
            }

            $subtotal = $plant->price * $item['quantity'];
            $total += $subtotal;

            $orderItems[] = [
                'plant_id' => $plant->id,
                'quantity' => $item['quantity'],
                'price' => $plant->price,
            ];
        }

        // Create order
        $order = Order::create([
            'user_id' => $user->id,
            'total' => $total,
            'status' => 'pending',
        ]);

        // Create order items
        foreach ($orderItems as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'plant_id' => $item['plant_id'],
                'quantity' => $item['quantity'],
                'price' => $item['price'],
            ]);
        }

        // Send order confirmation email
        try {
            Mail::to($user->email)->send(new \App\Mail\OrderConfirmation($order));
        } catch (\Exception $e) {
            \Log::error('Failed to send order confirmation email: ' . $e->getMessage());
        }

        return redirect()->route('orders.show', $order)
            ->with('success', 'Order placed successfully!');
    }

    /**
     * Display the specified order.
     */
    public function show(Order $order)
    {
        // Check if user owns the order or is admin
        if (Auth::id() !== $order->user_id && !Auth::user()->isAdmin()) {
            abort(403);
        }

        $order->load(['user', 'orderItems.plant.category']);

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }

    /**
     * Update the specified order status (admin only).
     */
    public function updateStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,paid,shipped',
        ]);

        $order->update($validated);

        return back()->with('success', 'Order status updated successfully!');
    }

    /**
     * Get user's orders.
     */
    public function userOrders()
    {
        $orders = Order::with('orderItems.plant.category')
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Generate PDF invoice for order.
     */
    public function generateInvoice(Order $order)
    {
        // Check if user owns the order or is admin
        if (Auth::id() !== $order->user_id && !Auth::user()->isAdmin()) {
            abort(403);
        }

        $order->load(['user', 'orderItems.plant.category']);

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdfs.invoice', [
            'order' => $order,
        ]);

        return $pdf->download("invoice-{$order->id}.pdf");
    }
}
