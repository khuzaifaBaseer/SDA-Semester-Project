package com.mealmovers.dao;
import com.mealmovers.model.CartItem;
import java.util.List;
public interface CartDAO {
    void addToCart(Long userId, Long menuId, int quantity);
    List<CartItem> getCartByUserId(Long userId);
    void updateQuantity(Long cartId, int quantity);
    void removeItem(Long cartId);
    void clearCartByUserId(Long userId);
}
