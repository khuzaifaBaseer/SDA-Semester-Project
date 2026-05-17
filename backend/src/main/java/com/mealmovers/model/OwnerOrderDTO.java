package com.mealmovers.model;
public class OwnerOrderDTO {
    private Long orderId; private Long userId; private String customerName; private double totalAmount; private String status; private String paymentMethod; private String createdAt;
    public Long getOrderId() { return orderId; } public void setOrderId(Long v) { this.orderId = v; }
    public Long getUserId() { return userId; } public void setUserId(Long v) { this.userId = v; }
    public String getCustomerName() { return customerName; } public void setCustomerName(String v) { this.customerName = v; }
    public double getTotalAmount() { return totalAmount; } public void setTotalAmount(double v) { this.totalAmount = v; }
    public String getStatus() { return status; } public void setStatus(String v) { this.status = v; }
    public String getPaymentMethod() { return paymentMethod; } public void setPaymentMethod(String v) { this.paymentMethod = v; }
    public String getCreatedAt() { return createdAt; } public void setCreatedAt(String v) { this.createdAt = v; }
}
