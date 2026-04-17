<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invoice #{{ $order->id }}</title>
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
        .company-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        .invoice-info {
            text-align: right;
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
        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .items-table th {
            background: #f3f4f6;
            padding: 10px;
            text-align: left;
            border-bottom: 2px solid #10b981;
        }
        .items-table td {
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }
        .items-table tr:last-child td {
            border-bottom: none;
        }
        .total-row {
            font-weight: bold;
            font-size: 18px;
            color: #10b981;
            text-align: right;
            padding: 15px 10px;
            background: #f9fafb;
        }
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
        <h2>Invoice #{{ $order->id }}</h2>
    </div>
    
    <div class="company-info">
        <div>
            <strong>Plant Garden Store</strong><br>
            123 Garden Lane<br>
            Green City, GC 12345<br>
            Phone: (555) 123-4567<br>
            Email: info@plantgardenstore.com
        </div>
        <div class="invoice-info">
            <strong>Invoice Date:</strong> {{ $order->created_at->format('F j, Y') }}<br>
            <strong>Order ID:</strong> #{{ $order->id }}<br>
            <strong>Status:</strong> {{ ucfirst($order->status) }}<br>
            <strong>Customer ID:</strong> #{{ $order->user_id }}
        </div>
    </div>

    <div class="section">
        <h3>Billing Information</h3>
        <div class="section-content">
            <strong>{{ $order->user->name }}</strong><br>
            {{ $order->user->email }}<br>
            Customer ID: #{{ $order->user_id }}
        </div>
    </div>

    <div class="section">
        <h3>Order Items</h3>
        <div class="section-content">
            <table class="items-table">
                <thead>
                    <tr>
                        <th>Plant Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($order->orderItems as $item)
                        <tr>
                            <td>{{ $item->plant->name }}</td>
                            <td>{{ $item->plant->category->name }}</td>
                            <td>{{ $item->quantity }}</td>
                            <td>${{ number_format($item->price, 2) }}</td>
                            <td>${{ number_format($item->subtotal, 2) }}</td>
                        </tr>
                    @endforeach
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="4" class="total-row">Total Amount:</td>
                        <td class="total-row">${{ number_format($order->total, 2) }}</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>

    <div class="footer">
        <p>Thank you for your business! Plant Garden Store - Bringing Nature to Your Home</p>
        <p>© {{ date('Y') }} Plant Garden Store. All rights reserved.</p>
    </div>
</body>
</html>
