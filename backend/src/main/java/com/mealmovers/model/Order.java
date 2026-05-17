package com.mealmovers.model;
import java.math.BigDecimal; import java.sql.Timestamp;
public class Order {
    private long orderId; private long userId; private long restaurantId; private BigDecimal totalAmount; private String status; private String paymentMethod; private Timestamp createdAt;
    public long getOrderId() { return orderId; } public void setOrderId(long v) { this.orderId = v; }
    public long getUserId() { return userId; } public void setUserId(long v) { this.userId = v; }
    public long getRestaurantId() { return restaurantId; } public void setRestaurantId(long v) { this.restaurantId = v; }
    public BigDecimal getTotalAmount() { return totalAmount; } public void setTotalAmount(BigDecimal v) { this.totalAmount = v; }
    public String getStatus() { return status; } public void setStatus(String v) { this.status = v; }
    public String getPaymentMethod() { return paymentMethod; } public void setPaymentMethod(String v) { this.paymentMethod = v; }
    public Timestamp getCreatedAt() { return createdAt; } public void setCreatedAt(Timestamp v) { this.createdAt = v; }
}
