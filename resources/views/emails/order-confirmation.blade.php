<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation #{{ $order->id }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: #10b981;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 8px 8px 0 0;
        }
        .content {
            background: #f9fafb;
            padding: 30px;
            border-radius: 0 0 8px 8px;
        }
        .order-info {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        .plant-item {
            border-bottom: 1px solid #e5e7eb;
            padding: 15px 0;
        }
        .plant-item:last-child {
            border-bottom: none;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            color: #6b7280;
            font-size: 14px;
        }
        .total {
            font-weight: bold;
            font-size: 18px;
            color: #10b981;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Plant Garden Store</h1>
        <h2>Order Confirmation</h2>
    </div>
    
    <div class="content">
        <div class="order-info">
            <h3>Order #{{ $order->id }}</h3>
            <p><strong>Date:</strong> {{ $order->created_at->format('F j, Y, g:i A') }}</p>
            <p><strong>Status:</strong> {{ ucfirst($order->status) }}</p>
            <p><strong>Customer:</strong> {{ $order->user->name }}</p>
        </div>

        <h3>Order Details</h3>
        
        @foreach($order->orderItems as $item)
            <div class="plant-item">
                <h4>{{ $item->plant->name }}</h4>
                <p>{{ $item->plant->description }}</p>
                <p>Quantity: {{ $item->quantity }} × ${{ number_format($item->price, 2) }} = ${{ number_format($item->subtotal, 2) }}</p>
            </div>
        @endforeach
        
        <div style="text-align: right; margin-top: 20px;">
            <p class="total">Total: ${{ number_format($order->total, 2) }}</p>
        </div>

        <div style="margin-top: 30px;">
            <h3>Thank You!</h3>
            <p>Thank you for your order from Plant Garden Store. We're preparing your plants for shipment and will notify you once they've been shipped.</p>
            <p>If you have any questions, please don't hesitate to contact us.</p>
        </div>
    </div>
    
    <div class="footer">
        <p>Plant Garden Store - Bringing Nature to Your Home</p>
        <p>© {{ date('Y') }} Plant Garden Store. All rights reserved.</p>
    </div>
</body>
</html>
