package com.mealmovers.service;
import com.mealmovers.dao.UserDao;
import com.mealmovers.model.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserServiceImpl implements UserService {
    private final UserDao userDao;
    public UserServiceImpl(UserDao userDao) { this.userDao = userDao; }

    @Override @Transactional
    public void registerUser(User user) { userDao.save(user); }

    @Override
    public User authenticate(String email, String password) {
        User u = userDao.getByEmail(email);
        return (u != null && u.getPassword().equals(password)) ? u : null;
    }
}
