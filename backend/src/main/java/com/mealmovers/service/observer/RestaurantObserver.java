package com.mealmovers.service.observer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * OBSERVER PATTERN — Concrete Observer #1.
 * Notifies the restaurant when a new order arrives.
 */
@Component
public class RestaurantObserver implements OrderObserver {
    private static final Logger log = LoggerFactory.getLogger(RestaurantObserver.class);

    @Override
    public void onOrderPlaced(Long orderId, Long userId, String status) {
        // In production: push to WebSocket, send email, push notification, etc.
        log.info("[RESTAURANT OBSERVER] New order #{} received from user {}. Status: {}", orderId, userId, status);
    }
}
