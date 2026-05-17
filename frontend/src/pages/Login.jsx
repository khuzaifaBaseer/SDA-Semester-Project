import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';

const s = {
  page: { minHeight: '100vh', background: 'linear-gradient(135deg,#fff5f0,#fff)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', borderRadius: 20, padding: '48px 40px', boxShadow: '0 20px 60px rgba(255,107,53,0.12)', width: '100%', maxWidth: 420 },
  logo: { textAlign: 'center', fontSize: 40, marginBottom: 8 },
  title: { textAlign: 'center', fontSize: 26, fontWeight: 800, color: '#1a1a1a', margin: '0 0 4px' },
  sub: { textAlign: 'center', color: '#888', fontSize: 14, marginBottom: 32 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 },
  input: { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e8e8e8', fontSize: 14, outline: 'none', boxSizing: 'border-box', transition: 'border 0.2s' },
  group: { marginBottom: 18 },
  btn: { width: '100%', padding: '13px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 },
  err: { background: '#fff0ed', color: '#e53e3e', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16, textAlign: 'center' },
  link: { textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' },
  a: { color: '#ff6b35', fontWeight: 600, textDecoration: 'none' },
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handle = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await login(form);
      setUser(res.data);
      navigate(res.data.role === 'RESTAURANT_OWNER' ? '/owner' : '/restaurants');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>🍔</div>
        <h1 style={s.title}>Welcome Back</h1>
        <p style={s.sub}>Sign in to your MealMovers account</p>
        {error && <div style={s.err}>{error}</div>}
        <form onSubmit={handle}>
          <div style={s.group}>
            <label style={s.label}>Email Address</label>
            <input style={s.input} type="email" placeholder="you@example.com" required
              value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          </div>
          <div style={s.group}>
            <label style={s.label}>Password</label>
            <input style={s.input} type="password" placeholder="••••••••" required
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          </div>
          <button style={s.btn} disabled={loading}>{loading ? 'Signing in…' : 'Sign In'}</button>
        </form>
        <div style={s.link}>
          Don't have an account? <Link to="/register" style={s.a}>Register here</Link>
        </div>
        <div style={{...s.link, marginTop: 12, fontSize: 12, color: '#bbb'}}>
          Demo: ali@mm.com / pass123 &nbsp;|&nbsp; owner1@mm.com / owner123
        </div>
      </div>
    </div>
  );
}
