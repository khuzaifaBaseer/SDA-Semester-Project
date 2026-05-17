# 🍔 MealMovers — SDA Project

**Design Patterns Implemented:**
- **Observer Pattern** (primary) — integrated inside MVC architecture
- **DAO Pattern** (secondary) — UserDao, RestaurantDao, CartDAO, OrderDAO, MenuDAO

---

## Architecture

```
React Frontend (localhost:3000)
        ↕ HTTP JSON (REST API)
Spring Boot Backend (localhost:8080)
        ↕ JDBC
MySQL Database (localhost:3306)
```

### How Observer Pattern Works

```
Customer places order → CartController (MVC Controller)
                              ↓
                      OrderService.createOrderFromCart()   ← Subject
                              ↓ notifyObservers()
                    ┌─────────┴──────────┐
          RestaurantObserver        CustomerObserver
          (logs new order)          (logs status update)
```

---

## Prerequisites

| Tool    | Version  |
|---------|----------|
| Java    | 17+      |
| Maven   | 3.8+     |
| Node.js | 18+      |
| MySQL   | 8.0+     |

---

## Step 1 — Setup Database

1. Open MySQL Workbench or CLI
2. Run the file: `database/schema.sql`

This creates `mealmovers_db` with 3 restaurants, menus, and demo accounts.

**Demo Accounts:**
| Role     | Email             | Password  |
|----------|-------------------|-----------|
| Customer | ali@mm.com        | pass123   |
| Customer | sara@mm.com       | pass123   |
| Owner    | owner1@mm.com     | owner123  |
| Owner    | owner2@mm.com     | owner123  |
| Owner    | owner3@mm.com     | owner123  |

---

## Step 2 — Configure Database Password

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mealmovers_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
```

---

## Step 3 — Run the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend starts at → **http://localhost:8080**

You should see in the terminal:
```
Started MealMoversApplication in X.XXX seconds
```

---

## Step 4 — Run the Frontend

Open a **new terminal window**:

```bash
cd frontend
npm install
npm start
```

Frontend starts at → **http://localhost:3000**

Your browser will open automatically.

---

## How to Use the App

### As a Customer (ali@mm.com / pass123)
1. Login → Browse Restaurants
2. Click a restaurant → View menu
3. Add items to cart
4. Go to Cart → Choose payment method → Place Order

### As a Restaurant Owner (owner1@mm.com / owner123)
1. Login → Owner Dashboard
2. See all incoming orders
3. Click "→ CONFIRMED", "→ PREPARING", "→ OUT_FOR_DELIVERY", "→ DELIVERED"
4. Each status change **triggers the Observer Pattern** (logged in backend console)

---

## REST API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET  | /api/auth/me | Get current session |
| GET  | /api/restaurants | List restaurants |
| GET  | /api/restaurants/{id} | Get restaurant |
| GET  | /api/restaurants/{id}/menu | Get menu |
| GET  | /api/cart | View cart |
| POST | /api/cart/add | Add item to cart |
| PUT  | /api/cart/update/{cartId} | Update quantity |
| DELETE | /api/cart/remove/{cartId} | Remove item |
| POST | /api/orders/place | Place order (Observer fires) |
| GET  | /api/orders/owner | Owner's orders |
| PUT  | /api/orders/{id}/status | Update status (Observer fires) |

---

## Design Patterns — For Presentation

### 1. Observer Pattern (Primary)

**Files:**
- `service/observer/OrderObserver.java` — interface (Subject contract)
- `service/observer/RestaurantObserver.java` — Concrete Observer #1
- `service/observer/CustomerObserver.java` — Concrete Observer #2
- `service/OrderServiceImpl.java` — Subject (holds observer list, calls notifyObservers)

**Key code in OrderServiceImpl:**
```java
// Injected automatically by Spring (all @Component observers)
private final List<OrderObserver> observers;

private void notifyObservers(Long orderId, Long userId, String status) {
    for (OrderObserver obs : observers) {
        obs.onOrderPlaced(orderId, userId, status);
    }
}
```

### 2. MVC Architecture
- **Model** → `model/` package (User, Order, Restaurant, Menu, CartItem…)
- **View** → React frontend (`src/pages/`)
- **Controller** → `controller/` package (AuthController, OrderController…)

### 3. DAO Pattern (Secondary)
- Interfaces: UserDao, RestaurantDao, CartDAO, OrderDAO, MenuDAO
- Implementations: UserDaoImpl, RestaurantDaoImpl, etc.
- Separates database logic from business logic

---

## Project Structure

```
mealmover-sda/
├── database/
│   └── schema.sql                         ← Run this first
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/mealmovers/
│       ├── MealMoversApplication.java     ← Main entry point
│       ├── config/
│       │   └── CorsConfig.java            ← Allows React to call backend
│       ├── model/                         ← MVC: Model layer
│       │   ├── User.java
│       │   ├── Restaurant.java
│       │   ├── Menu.java
│       │   ├── CartItem.java
│       │   ├── Order.java
│       │   ├── OrderItem.java
│       │   └── OwnerOrderDTO.java
│       ├── dao/                           ← DAO Pattern
│       │   ├── UserDao.java / UserDaoImpl.java
│       │   ├── RestaurantDao.java / RestaurantDaoImpl.java
│       │   ├── MenuDAO.java / MenuDAOImpl.java
│       │   ├── CartDAO.java / CartDAOImpl.java
│       │   └── OrderDAO.java / OrderDAOImpl.java
│       ├── service/                       ← Business Logic + Observer Pattern
│       │   ├── observer/
│       │   │   ├── OrderObserver.java     ← Observer interface
│       │   │   ├── RestaurantObserver.java← Concrete Observer #1
│       │   │   └── CustomerObserver.java  ← Concrete Observer #2
│       │   ├── OrderService.java / OrderServiceImpl.java  ← Subject
│       │   ├── UserService.java / UserServiceImpl.java
│       │   ├── CartService.java / CartServiceImpl.java
│       │   ├── RestaurantService.java / RestaurantServiceImpl.java
│       │   └── MenuService.java / MenuServiceImpl.java
│       └── controller/                    ← MVC: Controller layer (REST)
│           ├── AuthController.java
│           ├── RestaurantController.java
│           ├── CartController.java
│           └── OrderController.java
└── frontend/
    └── src/
        ├── index.js
        ├── App.jsx                        ← Routing
        ├── context/AuthContext.jsx        ← Global auth state
        ├── services/api.js                ← All Axios API calls
        ├── components/Navbar.jsx
        └── pages/
            ├── Home.jsx
            ├── Login.jsx
            ├── Register.jsx
            ├── Restaurants.jsx
            ├── MenuPage.jsx
            ├── Cart.jsx
            ├── ThankYou.jsx
            └── OwnerDashboard.jsx
```
