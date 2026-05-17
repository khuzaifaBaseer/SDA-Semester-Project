import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMenu, getRestaurantById, addToCart } from '../services/api';

const s = {
  page: { minHeight: '100vh', background: '#fafafa', padding: '32px 24px' },
  header: { maxWidth: 860, margin: '0 auto 28px', display: 'flex', alignItems: 'center', gap: 16 },
  back: { background: 'none', border: '1.5px solid #ddd', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', fontSize: 14, color: '#666', fontWeight: 500 },
  info: { flex: 1 },
  rname: { fontSize: 26, fontWeight: 800, color: '#1a1a1a', margin: 0 },
  raddr: { color: '#888', fontSize: 14, marginTop: 4 },
  grid: { maxWidth: 860, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 },
  card: { background: '#fff', borderRadius: 14, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' },
  name: { fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 6 },
  desc: { fontSize: 13, color: '#888', marginBottom: 12, lineHeight: 1.5 },
  price: { fontSize: 20, fontWeight: 800, color: '#ff6b35' },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  qtyRow: { display: 'flex', alignItems: 'center', gap: 8 },
  qBtn: { width: 30, height: 30, borderRadius: 6, border: '1.5px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#555', display:'flex', alignItems:'center', justifyContent:'center' },
  qty: { fontSize: 15, fontWeight: 700, minWidth: 24, textAlign: 'center' },
  addBtn: { background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600, fontSize: 13, cursor: 'pointer' },
  toast: { position: 'fixed', bottom: 24, right: 24, background: '#1a1a1a', color: '#fff', padding: '12px 20px', borderRadius: 10, fontWeight: 600, fontSize: 14, zIndex: 999, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' },
  badge: { display: 'inline-block', background: '#fff0ed', color: '#ff6b35', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, marginBottom: 8 },
};

export default function MenuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [toast, setToast] = useState('');

  useEffect(() => {
    getRestaurantById(id).then(r => setRestaurant(r.data));
    getMenu(id).then(r => setMenu(r.data));
  }, [id]);

  const qty = (menuId) => quantities[menuId] || 1;
  const setQty = (menuId, v) => setQuantities(q => ({...q, [menuId]: Math.max(1, v)}));

  const handleAdd = async (item) => {
    try {
      await addToCart(item.menuId, qty(item.menuId));
      setToast(`✓ ${item.name} added to cart!`);
      setTimeout(() => setToast(''), 2500);
    } catch (e) {
      setToast('Please login first');
      setTimeout(() => setToast(''), 2000);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <button style={s.back} onClick={() => navigate('/restaurants')}>← Back</button>
        {restaurant && (
          <div style={s.info}>
            <h1 style={s.rname}>{restaurant.name}</h1>
            <div style={s.raddr}>📍 {restaurant.address} &nbsp;·&nbsp; 📞 {restaurant.phone}</div>
          </div>
        )}
        <button style={{...s.addBtn, padding: '10px 18px'}} onClick={() => navigate('/cart')}>🛒 View Cart</button>
      </div>

      <div style={s.grid}>
        {menu.map(item => (
          <div key={item.menuId} style={s.card}>
            <div style={s.badge}>{item.available ? '✅ Available' : '❌ Unavailable'}</div>
            <div style={s.name}>{item.name}</div>
            <div style={s.desc}>{item.description}</div>
            <div style={s.row}>
              <div style={s.price}>Rs {Number(item.price).toLocaleString()}</div>
              <div style={s.qtyRow}>
                <button style={s.qBtn} onClick={() => setQty(item.menuId, qty(item.menuId)-1)}>−</button>
                <span style={s.qty}>{qty(item.menuId)}</span>
                <button style={s.qBtn} onClick={() => setQty(item.menuId, qty(item.menuId)+1)}>+</button>
              </div>
            </div>
            <button style={{...s.addBtn, width: '100%', marginTop: 12, padding: '10px'}}
              disabled={!item.available} onClick={() => handleAdd(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {toast && <div style={s.toast}>{toast}</div>}
    </div>
  );
}
