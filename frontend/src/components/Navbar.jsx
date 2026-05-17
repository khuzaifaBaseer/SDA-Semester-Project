import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
    padding: '0 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    boxShadow: '0 2px 12px rgba(255,107,53,0.3)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { color: '#fff', fontWeight: 800, fontSize: 22, textDecoration: 'none', letterSpacing: '-0.5px' },
  links: { display: 'flex', alignItems: 'center', gap: 8 },
  link: {
    color: 'rgba(255,255,255,0.9)', textDecoration: 'none', padding: '8px 14px',
    borderRadius: 8, fontWeight: 500, fontSize: 14, transition: 'background 0.2s',
  },
  btn: {
    background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.4)',
    padding: '7px 16px', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 14,
  },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => { await logout(); navigate('/login'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🍔 MealMovers</Link>
      <div style={styles.links}>
        {!user && <>
          <Link to="/login"    style={styles.link}>Login</Link>
          <Link to="/register" style={styles.link}>Register</Link>
        </>}
        {user?.role === 'CUSTOMER' && <>
          <Link to="/restaurants" style={styles.link}>Restaurants</Link>
          <Link to="/cart"        style={styles.link}>🛒 Cart</Link>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Hi, {user.name}</span>
          <button style={styles.btn} onClick={handleLogout}>Logout</button>
        </>}
        {user?.role === 'RESTAURANT_OWNER' && <>
          <Link to="/owner" style={styles.link}>📋 My Orders</Link>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Hi, {user.name}</span>
          <button style={styles.btn} onClick={handleLogout}>Logout</button>
        </>}
      </div>
    </nav>
  );
}
