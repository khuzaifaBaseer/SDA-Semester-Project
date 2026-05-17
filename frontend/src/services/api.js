import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,          // send session cookie
  headers: { 'Content-Type': 'application/json' },
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const register  = (data)  => api.post('/auth/register', data);
export const login     = (data)  => api.post('/auth/login', data);
export const logout    = ()      => api.post('/auth/logout');
export const getMe     = ()      => api.get('/auth/me');

// ── Restaurants ───────────────────────────────────────────────────────────────
export const getRestaurants     = ()   => api.get('/restaurants');
export const getRestaurantById  = (id) => api.get(`/restaurants/${id}`);
export const getMenu            = (id) => api.get(`/restaurants/${id}/menu`);

// ── Cart ──────────────────────────────────────────────────────────────────────
export const getCart    = ()                         => api.get('/cart');
export const addToCart  = (menuId, quantity)         => api.post('/cart/add', { menuId, quantity });
export const updateCart = (cartId, quantity)         => api.put(`/cart/update/${cartId}`, { quantity });
export const removeCart = (cartId)                   => api.delete(`/cart/remove/${cartId}`);
export const clearCart  = ()                         => api.delete('/cart/clear');

// ── Orders ────────────────────────────────────────────────────────────────────
export const placeOrder      = (paymentMethod)       => api.post('/orders/place', { paymentMethod });
export const getOwnerOrders  = ()                    => api.get('/orders/owner');
export const updateStatus    = (orderId, status)     => api.put(`/orders/${orderId}/status`, { status });
