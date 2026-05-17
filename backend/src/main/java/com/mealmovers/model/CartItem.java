package com.mealmovers.model;
public class CartItem {
    private Long cartId; private Long userId; private Long menuId; private String name; private double price; private int quantity;
    public Long getCartId() { return cartId; } public void setCartId(Long v) { this.cartId = v; }
    public Long getUserId() { return userId; } public void setUserId(Long v) { this.userId = v; }
    public Long getMenuId() { return menuId; } public void setMenuId(Long v) { this.menuId = v; }
    public String getName() { return name; } public void setName(String v) { this.name = v; }
    public double getPrice() { return price; } public void setPrice(double v) { this.price = v; }
    public int getQuantity() { return quantity; } public void setQuantity(int v) { this.quantity = v; }
}
