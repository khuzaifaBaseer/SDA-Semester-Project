package com.mealmovers.controller;

import com.mealmovers.model.User;
import com.mealmovers.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * MVC Controller — handles login & registration.
 * Returns JSON to React frontend.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    public AuthController(UserService userService) { this.userService = userService; }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            if (user.getRole() == null || user.getRole().isBlank()) user.setRole("CUSTOMER");
            userService.registerUser(user);
            return ResponseEntity.ok(Map.of("message", "Registered successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email already exists"));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body, HttpSession session) {
        User user = userService.authenticate(body.get("email"), body.get("password"));
        if (user == null)
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password"));

        session.setAttribute("currentUserId",   user.getUserId());
        session.setAttribute("currentUserName", user.getName());
        session.setAttribute("currentUserRole", user.getRole());

        return ResponseEntity.ok(Map.of(
            "userId",   user.getUserId(),
            "name",     user.getName(),
            "email",    user.getEmail(),
            "role",     user.getRole()
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        Long uid = (Long) session.getAttribute("currentUserId");
        if (uid == null) return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
        return ResponseEntity.ok(Map.of(
            "userId", uid,
            "name",   session.getAttribute("currentUserName"),
            "role",   session.getAttribute("currentUserRole")
        ));
    }
}
