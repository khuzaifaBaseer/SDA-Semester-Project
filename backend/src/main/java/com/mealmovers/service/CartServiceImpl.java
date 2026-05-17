package com.mealmovers.service;
import com.mealmovers.dao.CartDAO;
import com.mealmovers.model.CartItem;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {
    private final CartDAO dao;
    public CartServiceImpl(CartDAO dao) { this.dao = dao; }
    public void addToCart(Long userId, Long menuId, int quantity) { dao.addToCart(userId, menuId, quantity); }
    public List<CartItem> getCartByUserId(Long userId) { return dao.getCartByUserId(userId); }
    public void updateQuantity(Long cartId, int quantity) { dao.updateQuantity(cartId, quantity); }
    public void removeItem(Long cartId) { dao.removeItem(cartId); }
    public void clearCart(Long userId) { dao.clearCartByUserId(userId); }
}
