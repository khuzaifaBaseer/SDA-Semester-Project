package com.mealmovers.service.observer;

/**
 * OBSERVER PATTERN — Observer interface.
 * Any class that wants to be notified of order events implements this.
 */
public interface OrderObserver {
    void onOrderPlaced(Long orderId, Long userId, String status);
}
