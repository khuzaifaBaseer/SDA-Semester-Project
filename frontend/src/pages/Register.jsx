import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';

const s = {
  page: { minHeight: '100vh', background: 'linear-gradient(135deg,#fff5f0,#fff)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', borderRadius: 20, padding: '48px 40px', boxShadow: '0 20px 60px rgba(255,107,53,0.12)', width: '100%', maxWidth: 440 },
  logo: { textAlign: 'center', fontSize: 40, marginBottom: 8 },
  title: { textAlign: 'center', fontSize: 26, fontWeight: 800, color: '#1a1a1a', margin: '0 0 4px' },
  sub: { textAlign: 'center', color: '#888', fontSize: 14, marginBottom: 32 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 },
  input: { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e8e8e8', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  select: { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e8e8e8', fontSize: 14, outline: 'none', boxSizing: 'border-box', background: '#fff' },
  group: { marginBottom: 18 },
  btn: { width: '100%', padding: '13px', background: 'linear-gradient(135deg,#ff6b35,#f7931e)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 },
  err: { background: '#fff0ed', color: '#e53e3e', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16, textAlign: 'center' },
  ok: { background: '#f0fff4', color: '#276749', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16, textAlign: 'center' },
  link: { textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' },
  a: { color: '#ff6b35', fontWeight: 600, textDecoration: 'none' },
};

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'CUSTOMER' });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = async e => {
    e.preventDefault();
    setLoading(true); setError(''); setSuccess('');
    try {
      await register(form);
      setSuccess('Account created! Redirecting to login…');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>🍔</div>
        <h1 style={s.title}>Create Account</h1>
        <p style={s.sub}>Join MealMovers today</p>
        {error   && <div style={s.err}>{error}</div>}
        {success && <div style={s.ok}>{success}</div>}
        <form onSubmit={handle}>
          <div style={s.group}>
            <label style={s.label}>Full Name</label>
            <input style={s.input} placeholder="John Doe" required
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>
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
          <div style={s.group}>
            <label style={s.label}>Account Type</label>
            <select style={s.select} value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
              <option value="CUSTOMER">Customer</option>
              <option value="RESTAURANT_OWNER">Restaurant Owner</option>
            </select>
          </div>
          <button style={s.btn} disabled={loading}>{loading ? 'Creating…' : 'Create Account'}</button>
        </form>
        <div style={s.link}>Already have an account? <Link to="/login" style={s.a}>Sign in</Link></div>
      </div>
    </div>
  );
}
