package com.mealmovers.dao;
import com.mealmovers.model.CartItem;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class CartDAOImpl implements CartDAO {
    private final JdbcTemplate jdbc;
    public CartDAOImpl(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public void addToCart(Long userId, Long menuId, int quantity) {
        // If item exists for this user, increment quantity
        int updated = jdbc.update(
            "UPDATE cart SET quantity = quantity + ? WHERE user_id=? AND menu_id=?",
            quantity, userId, menuId);
        if (updated == 0)
            jdbc.update("INSERT INTO cart (user_id, menu_id, quantity) VALUES (?,?,?)", userId, menuId, quantity);
    }

    public List<CartItem> getCartByUserId(Long userId) {
        return jdbc.query(
            "SELECT c.cart_id, c.user_id, m.menu_id, m.name, m.price, c.quantity " +
            "FROM cart c JOIN menus m ON c.menu_id=m.menu_id WHERE c.user_id=?",
            new Object[]{userId}, (rs, n) -> {
                CartItem i = new CartItem();
                i.setCartId(rs.getLong("cart_id")); i.setUserId(rs.getLong("user_id"));
                i.setMenuId(rs.getLong("menu_id")); i.setName(rs.getString("name"));
                i.setPrice(rs.getDouble("price")); i.setQuantity(rs.getInt("quantity"));
                return i;
            });
    }

    public void updateQuantity(Long cartId, int quantity) {
        jdbc.update("UPDATE cart SET quantity=? WHERE cart_id=?", quantity, cartId);
    }
    public void removeItem(Long cartId) { jdbc.update("DELETE FROM cart WHERE cart_id=?", cartId); }
    public void clearCartByUserId(Long userId) { jdbc.update("DELETE FROM cart WHERE user_id=?", userId); }
}
