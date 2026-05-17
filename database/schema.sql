-- ==========================================
-- MealMovers SDA — Database Schema
-- Run this in MySQL before starting backend
-- ==========================================

CREATE DATABASE IF NOT EXISTS mealmovers_db;
USE mealmovers_db;

-- Users table (customers + restaurant owners)
CREATE TABLE IF NOT EXISTS users (
    user_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(100) NOT NULL,
    email     VARCHAR(150) NOT NULL UNIQUE,
    password  VARCHAR(255) NOT NULL,
    role      ENUM('CUSTOMER', 'RESTAURANT_OWNER') NOT NULL DEFAULT 'CUSTOMER'
);

-- Restaurants
CREATE TABLE IF NOT EXISTS restaurants (
    restaurant_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    owner_id      BIGINT NOT NULL,
    name          VARCHAR(150) NOT NULL,
    address       VARCHAR(255),
    phone         VARCHAR(20),
    FOREIGN KEY (owner_id) REFERENCES users(user_id)
);

-- Menu items
CREATE TABLE IF NOT EXISTS menus (
    menu_id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id BIGINT NOT NULL,
    name          VARCHAR(150) NOT NULL,
    description   TEXT,
    price         DECIMAL(10,2) NOT NULL,
    available     BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

-- Cart (per user)
CREATE TABLE IF NOT EXISTS cart (
    cart_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id   BIGINT NOT NULL,
    menu_id   BIGINT NOT NULL,
    quantity  INT NOT NULL DEFAULT 1,
    FOREIGN KEY (user_id)  REFERENCES users(user_id),
    FOREIGN KEY (menu_id)  REFERENCES menus(menu_id)
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
    order_id      BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id       BIGINT NOT NULL,
    restaurant_id BIGINT NOT NULL,
    total_amount  DECIMAL(10,2) NOT NULL,
    status        VARCHAR(50) NOT NULL DEFAULT 'PLACED',
    payment_method VARCHAR(50),
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)       REFERENCES users(user_id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

-- Order items (line items per order)
CREATE TABLE IF NOT EXISTS order_items (
    order_item_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id      BIGINT NOT NULL,
    menu_id       BIGINT NOT NULL,
    qty           INT NOT NULL,
    price         DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (menu_id)  REFERENCES menus(menu_id)
);

-- ==========================================
-- Sample Data
-- ==========================================

-- Owner accounts (password stored as plain text for demo)
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Pizza Palace Owner', 'owner1@mm.com', 'owner123', 'RESTAURANT_OWNER'),
('Burger Hub Owner',   'owner2@mm.com', 'owner123', 'RESTAURANT_OWNER'),
('Desi Dhaba Owner',   'owner3@mm.com', 'owner123', 'RESTAURANT_OWNER');

-- Customer accounts
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Ali Hassan',    'ali@mm.com',  'pass123', 'CUSTOMER'),
('Sara Ahmed',    'sara@mm.com', 'pass123', 'CUSTOMER');

-- Restaurants linked to owners
INSERT IGNORE INTO restaurants (owner_id, name, address, phone) VALUES
(1, 'Pizza Palace',  'F-7 Markaz, Islamabad',  '051-1111111'),
(2, 'Burger Hub',    'G-9, Islamabad',          '051-2222222'),
(3, 'Desi Dhaba',    'Blue Area, Islamabad',    '051-3333333');

-- Menus
INSERT IGNORE INTO menus (restaurant_id, name, description, price, available) VALUES
(1, 'Margherita Pizza',    'Classic tomato & mozzarella', 850.00,  TRUE),
(1, 'BBQ Chicken Pizza',   'Smoky BBQ with chicken',       1100.00, TRUE),
(1, 'Garlic Bread',        'Toasted with herb butter',     350.00,  TRUE),

(2, 'Classic Burger',      'Beef patty with fresh veggies',650.00,  TRUE),
(2, 'Zinger Burger',       'Crispy chicken fillet',        750.00,  TRUE),
(2, 'Loaded Fries',        'Cheese & jalapenos',           450.00,  TRUE),

(3, 'Chicken Karahi',      'Spicy Peshawari style',        1200.00, TRUE),
(3, 'Mutton Biryani',      'Dum-cooked aromatic rice',     950.00,  TRUE),
(3, 'Naan',                'Freshly baked tandoor naan',   60.00,   TRUE);
