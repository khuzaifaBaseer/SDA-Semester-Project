package com.mealmovers.service.observer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * OBSERVER PATTERN — Concrete Observer #2.
 * Notifies the customer when their order status changes.
 */
@Component
public class CustomerObserver implements OrderObserver {
    private static final Logger log = LoggerFactory.getLogger(CustomerObserver.class);

    @Override
    public void onOrderPlaced(Long orderId, Long userId, String status) {
        log.info("[CUSTOMER OBSERVER] User {} — order #{} status updated to: {}", userId, orderId, status);
    }
}
