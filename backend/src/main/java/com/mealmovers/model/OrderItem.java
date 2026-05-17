package com.mealmovers.model;
public class OrderItem {
    private Long orderItemId; private Long orderId; private Long menuId; private String menuName; private int qty; private double price;
    public Long getOrderItemId() { return orderItemId; } public void setOrderItemId(Long v) { this.orderItemId = v; }
    public Long getOrderId() { return orderId; } public void setOrderId(Long v) { this.orderId = v; }
    public Long getMenuId() { return menuId; } public void setMenuId(Long v) { this.menuId = v; }
    public String getMenuName() { return menuName; } public void setMenuName(String v) { this.menuName = v; }
    public int getQty() { return qty; } public void setQty(int v) { this.qty = v; }
    public double getPrice() { return price; } public void setPrice(double v) { this.price = v; }
}
