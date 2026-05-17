package com.mealmovers.dao;
import com.mealmovers.model.User;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.sql.ResultSet; import java.sql.SQLException;

@Repository
public class UserDaoImpl implements UserDao {
    private final JdbcTemplate jdbc;
    public UserDaoImpl(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public void save(User u) {
        jdbc.update("INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
                u.getName(), u.getEmail(), u.getPassword(), u.getRole());
    }

    @Override
    public User getByEmail(String email) {
        try {
            return jdbc.queryForObject(
                "SELECT user_id,name,email,password,role FROM users WHERE email=?",
                new Object[]{email}, new UserRowMapper());
        } catch (EmptyResultDataAccessException e) { return null; }
    }

    static class UserRowMapper implements RowMapper<User> {
        public User mapRow(ResultSet rs, int n) throws SQLException {
            User u = new User();
            u.setUserId(rs.getLong("user_id")); u.setName(rs.getString("name"));
            u.setEmail(rs.getString("email")); u.setPassword(rs.getString("password"));
            u.setRole(rs.getString("role")); return u;
        }
    }
}
