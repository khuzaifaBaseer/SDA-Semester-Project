package com.mealmovers.dao;
import com.mealmovers.model.CartItem;
import com.mealmovers.model.OwnerOrderDTO;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.sql.*; import java.util.List;

@Repository
public class OrderDAOImpl implements OrderDAO {
    private final JdbcTemplate jdbc;
    private final CartDAO cartDAO;
    public OrderDAOImpl(JdbcTemplate jdbc, CartDAO cartDAO) { this.jdbc = jdbc; this.cartDAO = cartDAO; }

    @Override
    public Long createOrderFromCart(Long userId, String paymentMethod) {
        List<CartItem> items = cartDAO.getCartByUserId(userId);
        if (items == null || items.isEmpty()) throw new IllegalStateException("Cart is empty");

        double total = items.stream().mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();

        Long restaurantId = jdbc.queryForObject(
            "SELECT restaurant_id FROM menus WHERE menu_id=?", Long.class, items.get(0).getMenuId());

        KeyHolder kh = new GeneratedKeyHolder();
        jdbc.update(con -> {
            PreparedStatement ps = con.prepareStatement(
                "INSERT INTO orders (user_id, restaurant_id, total_amount, status, payment_method) VALUES (?,?,?,?,?)",
                Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, userId); ps.setLong(2, restaurantId);
            ps.setBigDecimal(3, BigDecimal.valueOf(total));
            ps.setString(4, "PLACED"); ps.setString(5, paymentMethod);
            return ps;
        }, kh);

        Long orderId = kh.getKey().longValue();
        for (CartItem item : items)
            jdbc.update("INSERT INTO order_items (order_id, menu_id, qty, price) VALUES (?,?,?,?)",
                orderId, item.getMenuId(), item.getQuantity(), item.getPrice());

        cartDAO.clearCartByUserId(userId);
        return orderId;
    }

    @Override
    public List<OwnerOrderDTO> getOrdersForOwner(Long ownerId) {
        return jdbc.query(
            "SELECT o.order_id, o.user_id, u.name AS customer_name, o.total_amount, " +
            "o.status, o.payment_method, o.created_at " +
            "FROM orders o JOIN restaurants r ON o.restaurant_id=r.restaurant_id " +
            "JOIN users u ON o.user_id=u.user_id WHERE r.owner_id=? ORDER BY o.order_id DESC",
            new Object[]{ownerId}, (rs, n) -> {
                OwnerOrderDTO d = new OwnerOrderDTO();
                d.setOrderId(rs.getLong("order_id")); d.setUserId(rs.getLong("user_id"));
                d.setCustomerName(rs.getString("customer_name"));
                d.setTotalAmount(rs.getDouble("total_amount")); d.setStatus(rs.getString("status"));
                d.setPaymentMethod(rs.getString("payment_method"));
                d.setCreatedAt(rs.getString("created_at")); return d;
            });
    }

    @Override
    public boolean updateOrderStatus(Long orderId, String status) {
        return jdbc.update("UPDATE orders SET status=? WHERE order_id=?", status, orderId) > 0;
    }
}
