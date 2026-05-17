package com.mealmovers.service;
import com.mealmovers.dao.MenuDAO;
import com.mealmovers.model.Menu;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MenuServiceImpl implements MenuService {
    private final MenuDAO dao;
    public MenuServiceImpl(MenuDAO dao) { this.dao = dao; }
    public List<Menu> getMenuByRestaurantId(long restaurantId) { return dao.getMenuByRestaurantId(restaurantId); }
}
