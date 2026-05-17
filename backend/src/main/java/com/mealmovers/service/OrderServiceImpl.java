package com.mealmovers.service;

import com.mealmovers.dao.OrderDAO;
import com.mealmovers.model.OwnerOrderDTO;
import com.mealmovers.service.observer.OrderObserver;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * OBSERVER PATTERN — Subject (Publisher).
 * Holds a list of observers and notifies them on order events.
 * MVC — Service layer (Model in MVC terms).
 */
@Service
public class OrderServiceImpl implements OrderService {

    private final OrderDAO orderDAO;
    private final List<OrderObserver> observers;   // ← all @Component observers injected automatically

    public OrderServiceImpl(OrderDAO orderDAO, List<OrderObserver> observers) {
        this.orderDAO  = orderDAO;
        this.observers = observers;
    }

    /** Notify every registered observer */
    private void notifyObservers(Long orderId, Long userId, String status) {
        for (OrderObserver obs : observers) {
            obs.onOrderPlaced(orderId, userId, status);
        }
    }

    @Override
    @Transactional
    public Long createOrderFromCart(Long userId, String paymentMethod) {
        Long orderId = orderDAO.createOrderFromCart(userId, paymentMethod);
        notifyObservers(orderId, userId, "PLACED");   // ← Observer pattern fires here
        return orderId;
    }

    @Override
    public List<OwnerOrderDTO> getOrdersForOwner(Long ownerId) {
        return orderDAO.getOrdersForOwner(ownerId);
    }

    @Override
    @Transactional
    public boolean updateOrderStatus(Long orderId, String status, Long userId) {
        boolean updated = orderDAO.updateOrderStatus(orderId, status);
        if (updated) notifyObservers(orderId, userId, status);  // ← Observer fires on every status change
        return updated;
    }
}
