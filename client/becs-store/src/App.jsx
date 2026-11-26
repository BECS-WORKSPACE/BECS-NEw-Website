import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Footer from './components/Footer';


import Home from './pages/Home';
import Products from './pages/Products';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPassword from './pages/ForgotPassword';
import VerifyOTP from './pages/VerifyOTP';
import ResetPassword from './pages/ResetPassword';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';

export default function App() {
  const routerBasename = '';
  return (
    <ThemeProvider>
      <ShopProvider>
        <Router basename={routerBasename}>
          <div className="shop-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  borderRadius: '12px',
                  background: '#ffffff',
                  color: '#17233c',
                  border: '1px solid #e4eaf4',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: '14px',
                  padding: '12px 16px',
                },
                success: {
                  style: { border: '1px solid #bbf7d0' },
                  iconTheme: { primary: '#0f8f5d', secondary: '#f0fdf4' },
                },
                error: {
                  style: { border: '1px solid #fecdd3' },
                  iconTheme: { primary: '#e6223b', secondary: '#fff5f5' },
                },
              }}
            />
            <div style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/verify-otp" element={<VerifyOTP />} />
                <Route path="/reset-password" element={<ResetPassword />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </Router>
      </ShopProvider>
    </ThemeProvider>
  );
}
