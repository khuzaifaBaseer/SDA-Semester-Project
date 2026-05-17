package com.mealmovers.model;
import java.math.BigDecimal;
public class Menu {
    private long menuId; private long restaurantId; private String name; private String description; private BigDecimal price; private boolean available;
    public long getMenuId() { return menuId; } public void setMenuId(long v) { this.menuId = v; }
    public long getRestaurantId() { return restaurantId; } public void setRestaurantId(long v) { this.restaurantId = v; }
    public String getName() { return name; } public void setName(String v) { this.name = v; }
    public String getDescription() { return description; } public void setDescription(String v) { this.description = v; }
    public BigDecimal getPrice() { return price; } public void setPrice(BigDecimal v) { this.price = v; }
    public boolean isAvailable() { return available; } public void setAvailable(boolean v) { this.available = v; }
}
