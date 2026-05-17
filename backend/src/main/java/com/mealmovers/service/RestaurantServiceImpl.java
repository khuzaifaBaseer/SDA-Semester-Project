package com.mealmovers.service;
import com.mealmovers.dao.RestaurantDao;
import com.mealmovers.model.Restaurant;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RestaurantServiceImpl implements RestaurantService {
    private final RestaurantDao dao;
    public RestaurantServiceImpl(RestaurantDao dao) { this.dao = dao; }
    public List<Restaurant> getAllRestaurants() { return dao.findAll(); }
    public Restaurant getRestaurantById(Long id) { return dao.findById(id); }
}
