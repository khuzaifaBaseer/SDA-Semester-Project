package com.mealmovers.dao;
import com.mealmovers.model.Restaurant;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.sql.ResultSet; import java.sql.SQLException; import java.util.List;

@Repository
public class RestaurantDaoImpl implements RestaurantDao {
    private final JdbcTemplate jdbc;
    public RestaurantDaoImpl(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    private static final RowMapper<Restaurant> MAP = (rs, n) -> {
        Restaurant r = new Restaurant();
        r.setRestaurantId(rs.getLong("restaurant_id")); r.setOwnerId(rs.getLong("owner_id"));
        r.setName(rs.getString("name")); r.setAddress(rs.getString("address")); r.setPhone(rs.getString("phone"));
        return r;
    };

    public List<Restaurant> findAll() { return jdbc.query("SELECT * FROM restaurants", MAP); }
    public Restaurant findById(Long id) {
        try { return jdbc.queryForObject("SELECT * FROM restaurants WHERE restaurant_id=?", new Object[]{id}, MAP); }
        catch (EmptyResultDataAccessException e) { return null; }
    }
    public Restaurant findByOwnerId(Long ownerId) {
        try { return jdbc.queryForObject("SELECT * FROM restaurants WHERE owner_id=?", new Object[]{ownerId}, MAP); }
        catch (EmptyResultDataAccessException e) { return null; }
    }
}
