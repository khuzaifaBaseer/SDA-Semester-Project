package com.mealmovers.dao;
import com.mealmovers.model.OwnerOrderDTO;
import java.util.List;
public interface OrderDAO {
    Long createOrderFromCart(Long userId, String paymentMethod);
    List<OwnerOrderDTO> getOrdersForOwner(Long ownerId);
    boolean updateOrderStatus(Long orderId, String status);
}
