import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRestaurants } from '../services/api';

const EMOJI = ['🍕','🍔','🍛','🌮','🍜','🥘'];

const s = {
  page: { minHeight: '100vh', background: '#fafafa', padding: '32px 24px' },
  header: { maxWidth: 900, margin: '0 auto 32px', textAlign: 'center' },
  h1: { fontSize: 32, fontWeight: 800, color: '#1a1a1a', margin: 0 },
  sub: { color: '#888', marginTop: 8, fontSize: 15 },
  grid: { maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 20 },
  card: { background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 16px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', border: '1px solid #f0f0f0' },
  emoji: { fontSize: 48, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: 700, color: '#1a1a1a', marginBottom: 6 },
  addr: { fontSize: 13, color: '#888', marginBottom: 4 },
  phone: { fontSize: 13, color: '#aaa' },
  btn: { marginTop: 16, width: '100%', padding: '10px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: 'pointer' },
  loading: { textAlign: 'center', padding: 80, color: '#888', fontSize: 18 },
};

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getRestaurants().then(r => setRestaurants(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={s.loading}>Loading restaurants…</div>;

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.h1}>Choose a Restaurant</h1>
        <p style={s.sub}>Fresh food delivered to your door</p>
      </div>
      <div style={s.grid}>
        {restaurants.map((r, i) => (
          <div key={r.restaurantId} style={s.card}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,107,53,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)'; }}>
            <div style={s.emoji}>{EMOJI[i % EMOJI.length]}</div>
            <div style={s.name}>{r.name}</div>
            <div style={s.addr}>📍 {r.address}</div>
            <div style={s.phone}>📞 {r.phone}</div>
            <button style={s.btn} onClick={() => navigate(`/menu/${r.restaurantId}`)}>View Menu →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
