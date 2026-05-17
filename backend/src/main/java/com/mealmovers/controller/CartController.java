package com.mealmovers.controller;

import com.mealmovers.model.CartItem;
import com.mealmovers.service.CartService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List; import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    public CartController(CartService cartService) { this.cartService = cartService; }

    private Long userId(HttpSession s) { return (Long) s.getAttribute("currentUserId"); }

    @GetMapping
    public ResponseEntity<?> view(HttpSession session) {
        Long uid = userId(session);
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        return ResponseEntity.ok(cartService.getCartByUserId(uid));
    }

    @PostMapping("/add")
    public ResponseEntity<?> add(@RequestBody Map<String,Object> body, HttpSession session) {
        Long uid = userId(session);
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        Long menuId  = Long.valueOf(body.get("menuId").toString());
        int  qty     = Integer.parseInt(body.get("quantity").toString());
        cartService.addToCart(uid, menuId, qty);
        return ResponseEntity.ok(Map.of("message","Added to cart"));
    }

    @PutMapping("/update/{cartId}")
    public ResponseEntity<?> update(@PathVariable Long cartId, @RequestBody Map<String,Integer> body) {
        cartService.updateQuantity(cartId, body.get("quantity"));
        return ResponseEntity.ok(Map.of("message","Updated"));
    }

    @DeleteMapping("/remove/{cartId}")
    public ResponseEntity<?> remove(@PathVariable Long cartId) {
        cartService.removeItem(cartId);
        return ResponseEntity.ok(Map.of("message","Removed"));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clear(HttpSession session) {
        Long uid = userId(session);
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        cartService.clearCart(uid);
        return ResponseEntity.ok(Map.of("message","Cart cleared"));
    }
}
