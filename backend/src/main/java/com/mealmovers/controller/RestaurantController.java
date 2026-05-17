package com.mealmovers.controller;

import com.mealmovers.model.Menu;
import com.mealmovers.model.Restaurant;
import com.mealmovers.service.MenuService;
import com.mealmovers.service.RestaurantService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    private final RestaurantService restaurantService;
    private final MenuService menuService;

    public RestaurantController(RestaurantService rs, MenuService ms) {
        this.restaurantService = rs; this.menuService = ms;
    }

    @GetMapping
    public List<Restaurant> all() { return restaurantService.getAllRestaurants(); }

    @GetMapping("/{id}")
    public ResponseEntity<?> one(@PathVariable Long id) {
        Restaurant r = restaurantService.getRestaurantById(id);
        return r != null ? ResponseEntity.ok(r) : ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}/menu")
    public List<Menu> menu(@PathVariable Long id) { return menuService.getMenuByRestaurantId(id); }
}
