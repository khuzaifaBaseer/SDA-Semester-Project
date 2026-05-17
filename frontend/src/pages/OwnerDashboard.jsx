import React, { useEffect, useState } from 'react';
import { getOwnerOrders, updateStatus } from '../services/api';
import { useAuth } from '../context/AuthContext';

const STATUS_COLORS = {
  PLACED:     { bg: '#fff5f0', color: '#ff6b35' },
  CONFIRMED:  { bg: '#e8f4fd', color: '#2b6cb0' },
  PREPARING:  { bg: '#fefcbf', color: '#d69e2e' },
  OUT_FOR_DELIVERY: { bg: '#e6fffa', color: '#276749' },
  DELIVERED:  { bg: '#f0fff4', color: '#276749' },
  CANCELLED:  { bg: '#fff5f5', color: '#c53030' },
};

const NEXT_STATUS = {
  PLACED:     'CONFIRMED',
  CONFIRMED:  'PREPARING',
  PREPARING:  'OUT_FOR_DELIVERY',
  OUT_FOR_DELIVERY: 'DELIVERED',
};

const s = {
  page: { minHeight: '100vh', background: '#fafafa', padding: '32px 24px' },
  wrap: { maxWidth: 900, margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  h1: { fontSize: 28, fontWeight: 800, color: '#1a1a1a', margin: 0 },
  stats: { display: 'flex', gap: 14, marginBottom: 28 },
  stat: { flex: 1, background: '#fff', borderRadius: 14, padding: '18px 20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' },
  statNum: { fontSize: 26, fontWeight: 800, color: '#ff6b35' },
  statLbl: { fontSize: 12, color: '#888', marginTop: 2, fontWeight: 500 },
  card: { background: '#fff', borderRadius: 14, padding: '20px 24px', marginBottom: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: 16 },
  orderId: { fontWeight: 800, color: '#1a1a1a', fontSize: 16, minWidth: 80 },
  customer: { flex: 1 },
  name: { fontWeight: 600, fontSize: 14, color: '#333' },
  meta: { fontSize: 12, color: '#aaa', marginTop: 2 },
  amount: { fontWeight: 800, fontSize: 16, color: '#1a1a1a', minWidth: 90, textAlign: 'right' },
  badge: { display: 'inline-block', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 },
  btn: { padding: '8px 16px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap' },
  cancelBtn: { padding: '8px 12px', background: 'none', color: '#e53e3e', border: '1.5px solid #fed7d7', borderRadius: 8, fontWeight: 600, fontSize: 12, cursor: 'pointer', marginLeft: 6 },
  empty: { textAlign: 'center', padding: 80, color: '#aaa' },
};

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => getOwnerOrders().then(r => setOrders(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handle = async (orderId, status) => {
    await updateStatus(orderId, status);
    load();
  };

  const total = orders.reduce((s, o) => s + o.totalAmount, 0);
  const active = orders.filter(o => !['DELIVERED','CANCELLED'].includes(o.status)).length;
  const delivered = orders.filter(o => o.status === 'DELIVERED').length;

  if (loading) return <div style={{...s.page, textAlign:'center', paddingTop:80}}>Loading orders…</div>;

  return (
    <div style={s.page}>
      <div style={s.wrap}>
        <div style={s.header}>
          <div>
            <h1 style={s.h1}>📋 Owner Dashboard</h1>
            <div style={{color:'#888', marginTop:4, fontSize:14}}>Welcome back, {user?.name}</div>
          </div>
          <button style={{...s.btn, padding:'10px 18px'}} onClick={load}>↻ Refresh</button>
        </div>

        <div style={s.stats}>
          <div style={s.stat}><div style={s.statNum}>{orders.length}</div><div style={s.statLbl}>Total Orders</div></div>
          <div style={s.stat}><div style={s.statNum}>{active}</div><div style={s.statLbl}>Active</div></div>
          <div style={s.stat}><div style={s.statNum}>{delivered}</div><div style={s.statLbl}>Delivered</div></div>
          <div style={s.stat}><div style={{...s.statNum, fontSize:18}}>Rs {total.toLocaleString()}</div><div style={s.statLbl}>Revenue</div></div>
        </div>

        {orders.length === 0
          ? <div style={s.empty}>No orders yet. They'll appear here once customers order.</div>
          : orders.map(o => {
            const sc = STATUS_COLORS[o.status] || { bg: '#f0f0f0', color: '#888' };
            const next = NEXT_STATUS[o.status];
            return (
              <div key={o.orderId} style={s.card}>
                <div style={s.orderId}>#{o.orderId}</div>
                <div style={s.customer}>
                  <div style={s.name}>{o.customerName}</div>
                  <div style={s.meta}>{o.paymentMethod} · {o.createdAt?.slice(0,16)}</div>
                </div>
                <div style={s.amount}>Rs {o.totalAmount.toLocaleString()}</div>
                <span style={{...s.badge, background: sc.bg, color: sc.color}}>{o.status}</span>
                <div style={{display:'flex'}}>
                  {next && (
                    <button style={s.btn} onClick={() => handle(o.orderId, next)}>
                      → {next.replace('_',' ')}
                    </button>
                  )}
                  {o.status !== 'DELIVERED' && o.status !== 'CANCELLED' && (
                    <button style={s.cancelBtn} onClick={() => handle(o.orderId, 'CANCELLED')}>✕</button>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
