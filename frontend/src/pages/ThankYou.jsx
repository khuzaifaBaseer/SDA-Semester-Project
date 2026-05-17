import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const s = {
  page: { minHeight: '100vh', background: 'linear-gradient(135deg,#fff5f0,#fff)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', borderRadius: 24, padding: '56px 48px', boxShadow: '0 20px 60px rgba(255,107,53,0.12)', textAlign: 'center', maxWidth: 440, width: '100%' },
  icon: { fontSize: 72, marginBottom: 16 },
  h1: { fontSize: 28, fontWeight: 800, color: '#1a1a1a', margin: '0 0 8px' },
  sub: { color: '#888', marginBottom: 24, fontSize: 15 },
  badge: { display: 'inline-block', background: '#fff5f0', color: '#ff6b35', fontWeight: 700, padding: '10px 20px', borderRadius: 12, fontSize: 15, marginBottom: 24 },
  btn: { padding: '12px 28px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer' },
};

export default function ThankYou() {
  const { state } = useLocation();
  const navigate = useNavigate();
  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.icon}>🎉</div>
        <h1 style={s.h1}>Order Placed!</h1>
        <p style={s.sub}>Your food is on its way. Hang tight!</p>
        <div style={s.badge}>Order #{state?.orderId} · {state?.method}</div>
        <br/>
        <button style={s.btn} onClick={() => navigate('/restaurants')}>Order Again</button>
      </div>
    </div>
  );
}
