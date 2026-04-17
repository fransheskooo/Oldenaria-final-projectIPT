<?php

namespace App\Observers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Plant;
use Illuminate\Support\Facades\Log;

class OrderObserver
{
    /**
     * Handle the Order "created" event.
     * Automatically reduce plant stock when order is created.
     */
    public function created(Order $order): void
    {
        try {
            $orderItems = OrderItem::where('order_id', $order->id)->get();
            
            foreach ($orderItems as $item) {
                $plant = Plant::find($item->plant_id);
                
                if ($plant) {
                    $newStock = $plant->stock - $item->quantity;
                    
                    if ($newStock < 0) {
                        // Rollback the order if not enough stock
                        $order->delete();
                        Log::error("Order #{$order->id} rolled back due to insufficient stock for plant: {$plant->name}");
                        return;
                    }
                    
                    $plant->update(['stock' => $newStock]);
                    
                    // Log low stock warning
                    if ($newStock <= 5) {
                        Log::warning("Low stock alert: {$plant->name} now has {$newStock} items remaining.");
                    }
                }
            }
            
            Log::info("Order #{$order->id} processed successfully. Stock updated.");
            
        } catch (\Exception $e) {
            Log::error("Error processing order #{$order->id}: " . $e->getMessage());
        }
    }

    /**
     * Handle the Order "updated" event.
     * Handle order status changes.
     */
    public function updated(Order $order): void
    {
        if ($order->isDirty('status')) {
            $oldStatus = $order->getOriginal('status');
            $newStatus = $order->status;
            
            Log::info("Order #{$order->id} status changed from {$oldStatus} to {$newStatus}");
            
            // You can add additional logic here for different status changes
            switch ($newStatus) {
                case 'paid':
                    // Send payment confirmation email
                    // Update inventory metrics
                    break;
                case 'shipped':
                    // Send shipping notification
                    // Update shipping metrics
                    break;
            }
        }
    }

    /**
     * Handle the Order "deleted" event.
     * Restore stock when order is deleted (soft delete).
     */
    public function deleted(Order $order): void
    {
        try {
            $orderItems = OrderItem::where('order_id', $order->id)->get();
            
            foreach ($orderItems as $item) {
                $plant = Plant::find($item->plant_id);
                
                if ($plant) {
                    $plant->increment('stock', $item->quantity);
                    Log::info("Stock restored for {$plant->name}: +{$item->quantity} (Order #{$order->id} deleted)");
                }
            }
            
        } catch (\Exception $e) {
            Log::error("Error restoring stock for deleted order #{$order->id}: " . $e->getMessage());
        }
    }

    /**
     * Handle the Order "restored" event.
     * Reduce stock again when order is restored from soft delete.
     */
    public function restored(Order $order): void
    {
        // Re-apply stock reduction when order is restored
        $this->created($order);
    }

    /**
     * Handle the Order "force deleted" event.
     * Handle permanent order deletion.
     */
    public function forceDeleted(Order $order): void
    {
        Log::info("Order #{$order->id} permanently deleted");
    }
}
