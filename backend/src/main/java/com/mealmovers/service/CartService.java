package com.mealmovers.service;
import com.mealmovers.model.CartItem;
import java.util.List;
public interface CartService {
    void addToCart(Long userId, Long menuId, int quantity);
    List<CartItem> getCartByUserId(Long userId);
    void updateQuantity(Long cartId, int quantity);
    void removeItem(Long cartId);
    void clearCart(Long userId);
}
