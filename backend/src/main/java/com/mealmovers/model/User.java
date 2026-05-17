package com.mealmovers.model;
public class User {
    private Long userId; private String name; private String email; private String password; private String role;
    public Long getUserId() { return userId; } public void setUserId(Long v) { this.userId = v; }
    public String getName() { return name; } public void setName(String v) { this.name = v; }
    public String getEmail() { return email; } public void setEmail(String v) { this.email = v; }
    public String getPassword() { return password; } public void setPassword(String v) { this.password = v; }
    public String getRole() { return role; } public void setRole(String v) { this.role = v; }
}
