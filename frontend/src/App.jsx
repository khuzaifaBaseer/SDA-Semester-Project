import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar         from './components/Navbar';
import Home           from './pages/Home';
import Login          from './pages/Login';
import Register       from './pages/Register';
import Restaurants    from './pages/Restaurants';
import MenuPage       from './pages/MenuPage';
import Cart           from './pages/Cart';
import ThankYou       from './pages/ThankYou';
import OwnerDashboard from './pages/OwnerDashboard';

// Guard for customer-only routes
function CustomerRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'CUSTOMER') return <Navigate to="/owner" />;
  return children;
}

// Guard for owner-only routes
function OwnerRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'RESTAURANT_OWNER') return <Navigate to="/restaurants" />;
  return children;
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/login"      element={<Login />} />
        <Route path="/register"   element={<Register />} />

        {/* Customer routes */}
        <Route path="/restaurants" element={<CustomerRoute><Restaurants /></CustomerRoute>} />
        <Route path="/menu/:id"    element={<CustomerRoute><MenuPage /></CustomerRoute>} />
        <Route path="/cart"        element={<CustomerRoute><Cart /></CustomerRoute>} />
        <Route path="/thankyou"    element={<CustomerRoute><ThankYou /></CustomerRoute>} />

        {/* Owner routes */}
        <Route path="/owner" element={<OwnerRoute><OwnerDashboard /></OwnerRoute>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
