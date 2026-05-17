package com.mealmovers.dao;
import com.mealmovers.model.Menu;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class MenuDAOImpl implements MenuDAO {
    private final JdbcTemplate jdbc;
    public MenuDAOImpl(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<Menu> getMenuByRestaurantId(long restaurantId) {
        return jdbc.query("SELECT * FROM menus WHERE restaurant_id=?", new Object[]{restaurantId}, (rs, n) -> {
            Menu m = new Menu();
            m.setMenuId(rs.getLong("menu_id")); m.setRestaurantId(rs.getLong("restaurant_id"));
            m.setName(rs.getString("name")); m.setDescription(rs.getString("description"));
            m.setPrice(rs.getBigDecimal("price")); m.setAvailable(rs.getBoolean("available"));
            return m;
        });
    }
}
