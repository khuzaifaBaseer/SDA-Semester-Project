import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCart, removeCart, placeOrder } from '../services/api';

const s = {
  page: { minHeight: '100vh', background: '#fafafa', padding: '32px 24px' },
  wrap: { maxWidth: 760, margin: '0 auto' },
  h1: { fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 24 },
  empty: { textAlign: 'center', padding: 80, color: '#aaa', fontSize: 18 },
  card: { background: '#fff', borderRadius: 14, padding: 20, marginBottom: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: 16 },
  name: { flex: 1, fontWeight: 600, fontSize: 15, color: '#1a1a1a' },
  price: { color: '#888', fontSize: 13, marginTop: 2 },
  qtyRow: { display: 'flex', alignItems: 'center', gap: 8 },
  qBtn: { width: 30, height: 30, borderRadius: 6, border: '1.5px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#555', display:'flex', alignItems:'center', justifyContent:'center' },
  qty: { fontWeight: 700, minWidth: 24, textAlign: 'center' },
  subtotal: { fontWeight: 700, color: '#ff6b35', minWidth: 80, textAlign: 'right', fontSize: 15 },
  rmBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', fontSize: 20, padding: 4 },
  summary: { background: '#fff', borderRadius: 14, padding: 24, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginTop: 8 },
  row: { display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14, color: '#666' },
  total: { display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, color: '#1a1a1a', borderTop: '1.5px solid #f0f0f0', paddingTop: 14, marginTop: 4 },
  methods: { display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' },
  method: { flex: 1, minWidth: 100, padding: '12px 8px', borderRadius: 10, border: '2px solid #e8e8e8', background: '#fff', cursor: 'pointer', textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#444', transition: 'all 0.2s' },
  methodSel: { borderColor: '#ff6b35', background: '#fff5f0', color: '#ff6b35' },
  placeBtn: { width: '100%', marginTop: 18, padding: '14px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer' },
};

const METHODS = [
  { key: 'COD', label: '💵 Cash on Delivery' },
  { key: 'EASYPAY', label: '📱 EasyPaisa' },
  { key: 'JAZZCASH', label: '💳 JazzCash' },
];

export default function Cart() {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [method, setMethod]     = useState('COD');
  const [placing, setPlacing]   = useState(false);
  const navigate = useNavigate();

  const load = () => getCart().then(r => setItems(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = total > 0 ? 100 : 0;

  const handleQty = async (cartId, qty) => {
    if (qty < 1) return;
    await updateCart(cartId, qty);
    load();
  };
  const handleRemove = async (cartId) => { await removeCart(cartId); load(); };

  const handlePlace = async () => {
    setPlacing(true);
    try {
      const res = await placeOrder(method);
      navigate('/thankyou', { state: { orderId: res.data.orderId, method } });
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to place order');
    } finally { setPlacing(false); }
  };

  if (loading) return <div style={{...s.page, textAlign:'center', paddingTop:80}}>Loading cart…</div>;

  return (
    <div style={s.page}>
      <div style={s.wrap}>
        <h1 style={s.h1}>🛒 Your Cart</h1>
        {items.length === 0
          ? <div style={s.empty}>Your cart is empty<br/><button style={{marginTop:20, padding:'10px 24px', background:'#ff6b35', color:'#fff', border:'none', borderRadius:8, cursor:'pointer', fontWeight:600}} onClick={() => navigate('/restaurants')}>Browse Restaurants</button></div>
          : <>
            {items.map(item => (
              <div key={item.cartId} style={s.card}>
                <div style={{flex:1}}>
                  <div style={s.name}>{item.name}</div>
                  <div style={s.price}>Rs {item.price.toLocaleString()} each</div>
                </div>
                <div style={s.qtyRow}>
                  <button style={s.qBtn} onClick={() => handleQty(item.cartId, item.quantity-1)}>−</button>
                  <span style={s.qty}>{item.quantity}</span>
                  <button style={s.qBtn} onClick={() => handleQty(item.cartId, item.quantity+1)}>+</button>
                </div>
                <div style={s.subtotal}>Rs {(item.price * item.quantity).toLocaleString()}</div>
                <button style={s.rmBtn} onClick={() => handleRemove(item.cartId)}>✕</button>
              </div>
            ))}

            <div style={s.summary}>
              <div style={s.row}><span>Subtotal</span><span>Rs {total.toLocaleString()}</span></div>
              <div style={s.row}><span>Delivery</span><span>Rs {delivery}</span></div>
              <div style={s.total}><span>Total</span><span>Rs {(total + delivery).toLocaleString()}</span></div>

              <div style={{marginTop:18, fontWeight:700, color:'#444', fontSize:14}}>Payment Method</div>
              <div style={s.methods}>
                {METHODS.map(m => (
                  <button key={m.key} style={method === m.key ? {...s.method,...s.methodSel} : s.method}
                    onClick={() => setMethod(m.key)}>{m.label}</button>
                ))}
              </div>
              <button style={s.placeBtn} onClick={handlePlace} disabled={placing}>
                {placing ? 'Placing Order…' : `Place Order · Rs ${(total+delivery).toLocaleString()}`}
              </button>
            </div>
          </>}
      </div>
    </div>
  );
}
