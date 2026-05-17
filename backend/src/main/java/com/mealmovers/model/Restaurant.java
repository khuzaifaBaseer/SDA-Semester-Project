package com.mealmovers.model;
public class Restaurant {
    private Long restaurantId; private Long ownerId; private String name; private String address; private String phone;
    public Long getRestaurantId() { return restaurantId; } public void setRestaurantId(Long v) { this.restaurantId = v; }
    public Long getOwnerId() { return ownerId; } public void setOwnerId(Long v) { this.ownerId = v; }
    public String getName() { return name; } public void setName(String v) { this.name = v; }
    public String getAddress() { return address; } public void setAddress(String v) { this.address = v; }
    public String getPhone() { return phone; } public void setPhone(String v) { this.phone = v; }
}
