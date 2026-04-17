<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sales Report</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 20px;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #10b981;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .summary {
            display: flex;
            justify-content: space-around;
            margin-bottom: 30px;
            background: #f9fafb;
            padding: 20px;
            border-radius: 8px;
        }
        .summary-item {
            text-align: center;
        }
        .summary-item h3 {
            color: #10b981;
            margin: 0;
            font-size: 24px;
        }
        .summary-item p {
            margin: 5px 0 0 0;
            color: #6b7280;
        }
        .section {
            margin-bottom: 30px;
        }
        .section h3 {
            background: #10b981;
            color: white;
            padding: 10px;
            margin: 0;
        }
        .section-content {
            border: 1px solid #e5e7eb;
            padding: 15px;
        }
        .orders-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .orders-table th {
            background: #f3f4f6;
            padding: 10px;
            text-align: left;
            border-bottom: 2px solid #10b981;
        }
        .orders-table td {
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }
        .orders-table tr:last-child td {
            border-bottom: none;
        }
        .status-pending { color: #f59e0b; }
        .status-paid { color: #10b981; }
        .status-shipped { color: #3b82f6; }
        .footer {
            margin-top: 50px;
            text-align: center;
            color: #6b7280;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Plant Garden Store</h1>
        <h2>Sales Report</h2>
        <p>Generated on: {{ now()->format('F j, Y, g:i A') }}</p>
        @if($filters['start_date'] || $filters['end_date'] || $filters['status'])
            <p>
                Filters: 
                @if($filters['start_date']) Start: {{ $filters['start_date'] }} @endif
                @if($filters['end_date']) End: {{ $filters['end_date'] }} @endif
                @if($filters['status']) Status: {{ ucfirst($filters['status']) }} @endif
            </p>
        @endif
    </div>
    
    <div class="summary">
        <div class="summary-item">
            <h3>${{ number_format($totalSales, 2) }}</h3>
            <p>Total Sales</p>
        </div>
        <div class="summary-item">
            <h3>{{ $totalOrders }}</h3>
            <p>Total Orders</p>
        </div>
        <div class="summary-item">
            <h3>${{ number_format($avgOrderValue, 2) }}</h3>
            <p>Average Order Value</p>
        </div>
    </div>

    <div class="section">
        <h3>Order Details</h3>
        <div class="section-content">
            <table class="orders-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Total</th>
                        <th>Items</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($orders as $order)
                        <tr>
                            <td>#{{ $order->id }}</td>
                            <td>{{ $order->user->name }}</td>
                            <td>{{ $order->created_at->format('M j, Y') }}</td>
                            <td><span class="status-{{ $order->status }}">{{ ucfirst($order->status) }}</span></td>
                            <td>${{ number_format($order->total, 2) }}</td>
                            <td>{{ $order->orderItems->count() }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>

    <div class="footer">
        <p>Plant Garden Store - Sales Report - © {{ date('Y') }} Plant Garden Store</p>
    </div>
</body>
</html>
