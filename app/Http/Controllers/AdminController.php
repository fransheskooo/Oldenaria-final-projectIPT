<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Plant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function dashboard()
    {
        // Dashboard statistics
        $stats = [
            'total_sales' => Order::sum('total'),
            'total_orders' => Order::count(),
            'total_users' => User::count(),
            'total_plants' => Plant::count(),
            'pending_orders' => Order::where('status', 'pending')->count(),
            'paid_orders' => Order::where('status', 'paid')->count(),
            'shipped_orders' => Order::where('status', 'shipped')->count(),
        ];

        // Recent orders
        $recentOrders = Order::with('user')
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        // Top selling plants
        $topSellingPlants = Plant::with('category')
            ->withCount(['orderItems as total_sold' => function ($query) {
                $query->select(DB::raw('SUM(quantity)'));
            }])
            ->orderBy('total_sold', 'desc')
            ->take(5)
            ->get();

        // Low stock plants
        $lowStockPlants = Plant::where('stock', '<=', 5)
            ->with('category')
            ->orderBy('stock', 'asc')
            ->take(5)
            ->get();

        // Monthly sales for the last 6 months
        $monthlySales = Order::select(
                DB::raw('YEAR(created_at) as year'),
                DB::raw('MONTH(created_at) as month'),
                DB::raw('SUM(total) as total_sales'),
                DB::raw('COUNT(*) as order_count')
            )
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('year', 'month')
            ->orderBy('year', 'asc')
            ->orderBy('month', 'asc')
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentOrders' => $recentOrders,
            'topSellingPlants' => $topSellingPlants,
            'lowStockPlants' => $lowStockPlants,
            'monthlySales' => $monthlySales,
        ]);
    }

    /**
     * Generate sales report.
     */
    public function salesReport(Request $request)
    {
        $query = Order::with(['user', 'orderItems.plant']);

        // Filter by date range
        if ($request->has('start_date') && $request->start_date) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }
        if ($request->has('end_date') && $request->end_date) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        // Filter by status
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $orders = $query->orderBy('created_at', 'desc')->get();

        // Calculate statistics
        $totalSales = $orders->sum('total');
        $totalOrders = $orders->count();
        $avgOrderValue = $totalOrders > 0 ? $totalSales / $totalOrders : 0;

        $reportData = [
            'orders' => $orders,
            'totalSales' => $totalSales,
            'totalOrders' => $totalOrders,
            'avgOrderValue' => $avgOrderValue,
            'filters' => $request->only(['start_date', 'end_date', 'status']),
        ];

        if ($request->has('download') && $request->download) {
            $pdf = \Spatie\LaravelPdf\Facades\Pdf::view('pdfs.sales-report', $reportData);
            return $pdf->download('sales-report.pdf');
        }

        return Inertia::render('Admin/Reports/Sales', $reportData);
    }

    /**
     * Generate product report.
     */
    public function productReport(Request $request)
    {
        $query = Plant::with('category')
            ->withCount(['orderItems as total_sold' => function ($query) {
                $query->select(DB::raw('SUM(quantity)'));
            }])
            ->withSum(['orderItems' => function ($query) {
                $query->select(DB::raw('SUM(price * quantity)'));
            }], 'total_revenue');

        // Filter by category
        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by stock level
        if ($request->has('stock_level') && $request->stock_level) {
            switch ($request->stock_level) {
                case 'out_of_stock':
                    $query->where('stock', 0);
                    break;
                case 'low_stock':
                    $query->where('stock', '>', 0)->where('stock', '<=', 5);
                    break;
                case 'in_stock':
                    $query->where('stock', '>', 5);
                    break;
            }
        }

        $plants = $query->orderBy('total_sold', 'desc')->get();

        // Calculate statistics
        $totalProducts = $plants->count();
        $totalStock = $plants->sum('stock');
        $totalSold = $plants->sum('total_sold');
        $totalRevenue = $plants->sum('total_revenue');

        $reportData = [
            'plants' => $plants,
            'totalProducts' => $totalProducts,
            'totalStock' => $totalStock,
            'totalSold' => $totalSold,
            'totalRevenue' => $totalRevenue,
            'filters' => $request->only(['category_id', 'stock_level']),
        ];

        if ($request->has('download') && $request->download) {
            $pdf = \Spatie\LaravelPdf\Facades\Pdf::view('pdfs.product-report', $reportData);
            return $pdf->download('product-report.pdf');
        }

        return Inertia::render('Admin/Reports/Products', $reportData);
    }

    /**
     * Display user management page.
     */
    public function users()
    {
        $users = User::withCount('orders')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
        ]);
    }

    /**
     * Update user role (admin only).
     */
    public function updateUserRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => 'required|in:admin,customer',
        ]);

        $user->update($validated);

        return back()->with('success', 'User role updated successfully!');
    }
}
