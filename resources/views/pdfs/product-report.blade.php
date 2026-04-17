<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Report</title>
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
        .products-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .products-table th {
            background: #f3f4f6;
            padding: 10px;
            text-align: left;
            border-bottom: 2px solid #10b981;
        }
        .products-table td {
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }
        .products-table tr:last-child td {
            border-bottom: none;
        }
        .stock-low { color: #ef4444; font-weight: bold; }
        .stock-normal { color: #10b981; }
        .stock-out { color: #6b7280; font-style: italic; }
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
        <h2>Product Report</h2>
        <p>Generated on: {{ now()->format('F j, Y, g:i A') }}</p>
        @if($filters['category_id'] || $filters['stock_level'])
            <p>
                Filters: 
                @if($filters['category_id']) Category: {{ App\Models\Category::find($filters['category_id'])->name ?? 'Unknown' }} @endif
                @if($filters['stock_level']) Stock Level: {{ ucfirst(str_replace('_', ' ', $filters['stock_level'])) }} @endif
            </p>
        @endif
    </div>
    
    <div class="summary">
        <div class="summary-item">
            <h3>{{ $totalProducts }}</h3>
            <p>Total Products</p>
        </div>
        <div class="summary-item">
            <h3>{{ $totalStock }}</h3>
            <p>Total Stock</p>
        </div>
        <div class="summary-item">
            <h3>{{ $totalSold }}</h3>
            <p>Items Sold</p>
        </div>
        <div class="summary-item">
            <h3>${{ number_format($totalRevenue, 2) }}</h3>
            <p>Total Revenue</p>
        </div>
    </div>

    <div class="section">
        <h3>Product Details</h3>
        <div class="section-content">
            <table class="products-table">
                <thead>
                    <tr>
                        <th>Plant Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Current Stock</th>
                        <th>Total Sold</th>
                        <th>Revenue</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($plants as $plant)
                        <tr>
                            <td>{{ $plant->name }}</td>
                            <td>{{ $plant->category->name }}</td>
                            <td>${{ number_format($plant->price, 2) }}</td>
                            <td>
                                @if($plant->stock == 0)
                                    <span class="stock-out">Out of Stock</span>
                                @elseif($plant->stock <= 5)
                                    <span class="stock-low">{{ $plant->stock }} (Low)</span>
                                @else
                                    <span class="stock-normal">{{ $plant->stock }}</span>
                                @endif
                            </td>
                            <td>{{ $plant->total_sold ?? 0 }}</td>
                            <td>${{ number_format($plant->total_revenue ?? 0, 2) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>

    <div class="footer">
        <p>Plant Garden Store - Product Report - © {{ date('Y') }} Plant Garden Store</p>
    </div>
</body>
</html>
