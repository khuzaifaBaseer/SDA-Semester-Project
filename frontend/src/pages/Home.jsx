import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const s = {
  page: { minHeight: '100vh', background: 'linear-gradient(135deg, #fff5f0 0%, #fff 60%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center' },
  emoji: { fontSize: 80, marginBottom: 16 },
  h1: { fontSize: 48, fontWeight: 900, color: '#1a1a1a', margin: '0 0 12px', lineHeight: 1.1 },
  orange: { color: '#ff6b35' },
  sub: { fontSize: 18, color: '#666', maxWidth: 500, lineHeight: 1.6, marginBottom: 36 },
  row: { display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' },
  btn: { padding: '14px 32px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 20px rgba(255,107,53,0.35)' },
  btnOut: { padding: '14px 32px', background: '#fff', color: '#ff6b35', border: '2px solid #ff6b35', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer' },
  features: { display: 'flex', gap: 20, marginTop: 56, flexWrap: 'wrap', justifyContent: 'center' },
  feat: { background: '#fff', borderRadius: 16, padding: '24px 28px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', maxWidth: 200, textAlign: 'center' },
  featIcon: { fontSize: 36, marginBottom: 10 },
  featTitle: { fontWeight: 700, color: '#1a1a1a', fontSize: 14 },
  featSub: { color: '#888', fontSize: 12, marginTop: 4 },
};

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={s.page}>
      <div style={s.emoji}>🍔</div>
      <h1 style={s.h1}>Food Delivered <span style={s.orange}>Fast</span></h1>
      <p style={s.sub}>Order from the best restaurants near you. Fresh, hot, and at your doorstep in minutes.</p>
      <div style={s.row}>
        {user
          ? <button style={s.btn} onClick={() => navigate(user.role === 'RESTAURANT_OWNER' ? '/owner' : '/restaurants')}>
              {user.role === 'RESTAURANT_OWNER' ? 'View My Orders →' : 'Order Now →'}
            </button>
          : <>
              <button style={s.btn}    onClick={() => navigate('/register')}>Get Started →</button>
              <button style={s.btnOut} onClick={() => navigate('/login')}>Sign In</button>
            </>}
      </div>
      <div style={s.features}>
        {[['🏪','3 Restaurants','Browse top local spots'],['🛒','Easy Cart','Add items with one click'],['📦','Live Orders','Track your order status'],['💳','3 Payment Methods','COD, EasyPaisa, JazzCash']].map(([icon,title,sub]) => (
          <div key={title} style={s.feat}>
            <div style={s.featIcon}>{icon}</div>
            <div style={s.featTitle}>{title}</div>
            <div style={s.featSub}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
