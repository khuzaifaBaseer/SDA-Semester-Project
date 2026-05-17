package com.mealmovers.controller;

import com.mealmovers.service.OrderService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    public OrderController(OrderService orderService) { this.orderService = orderService; }

    /** Customer places order — triggers Observer pattern */
    @PostMapping("/place")
    public ResponseEntity<?> place(@RequestBody Map<String,String> body, HttpSession session) {
        Long uid = (Long) session.getAttribute("currentUserId");
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        try {
            Long orderId = orderService.createOrderFromCart(uid, body.get("paymentMethod"));
            return ResponseEntity.ok(Map.of("orderId", orderId, "message","Order placed successfully!"));
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** Owner updates order status — triggers Observer pattern */
    @PutMapping("/{orderId}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long orderId,
                                          @RequestBody Map<String,String> body,
                                          HttpSession session) {
        Long uid = (Long) session.getAttribute("currentUserId");
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        boolean ok = orderService.updateOrderStatus(orderId, body.get("status"), uid);
        return ok ? ResponseEntity.ok(Map.of("message","Status updated"))
                  : ResponseEntity.notFound().build();
    }

    /** Owner fetches their restaurant's orders */
    @GetMapping("/owner")
    public ResponseEntity<?> ownerOrders(HttpSession session) {
        Long ownerId = (Long) session.getAttribute("currentUserId");
        if (ownerId == null) return ResponseEntity.status(401).body(Map.of("error","Not logged in"));
        return ResponseEntity.ok(orderService.getOrdersForOwner(ownerId));
    }
}
