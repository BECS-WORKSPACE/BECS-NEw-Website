import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext, formatPrice } from '../context/ShopContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import BorderedIcon from './common/BorderedIcon';
import {
  FiHome,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiBell,
  FiMenu,
  FiZap,
  FiTruck,
  FiShield,
  FiRotateCcw,
  FiPhone,
  FiArrowUpRight,
  FiSearch,
  FiPackage,
  FiMapPin,
  FiLogOut,
  FiX,
  FiTag,
  FiAward,
  FiStar,
  FiSun,
  FiMoon
} from 'react-icons/fi';

function Navbar() {
  const { cartSummary, user, handleLogout, wishlistItems, products } = React.useContext(ShopContext);
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const megaMenuRef = useRef(null);
  const headerRef = useRef(null);

  const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'https://www.becsofficial.com';
  const trainingUrl = import.meta.env.VITE_TRAINING_URL || 'https://vidyapeeth.becsofficial.com';

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';



  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchFocused(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      // Close mega menu if clicked outside
      if (showMegaMenu && headerRef.current && !headerRef.current.contains(event.target)) {
        setShowMegaMenu(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setShowMegaMenu(false);
        setSearchFocused(false);
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showMegaMenu]);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm) {
      setSearchFocused(false);
      navigate(`/products?search=${searchTerm}`);
    }
  };

  const closeMegaMenu = () => setShowMegaMenu(false);

  const filteredSuggestions = searchTerm.length > 1
    ? products?.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 5)
    : [];

  const megaMenuCategories = [
    { title: 'Electronics', items: ['Microcontrollers', 'Displays', 'Passive Components'] },
    { title: 'Arduino', items: ['Arduino UNO', 'Arduino Nano', 'Arduino Mega', 'Shields'] },
    { title: 'Sensors', items: ['Temperature', 'Motion', 'Proximity', 'Optical'] },
    { title: 'Automation', items: ['Smart Relays', 'PLCs', 'Contactors'] },
    { title: 'Industrial', items: ['Heavy Duty Modules', 'Industrial Sensors'] },
    { title: 'IoT', items: ['ESP32', 'NodeMCU', 'Wireless Modules'] },
    { title: 'Educational Kits', items: ['Starter Kits', 'Robotics Kits', 'DIY Projects'] },
    { title: 'Power', items: ['Power Supplies', 'Batteries', 'Converters'] }
  ];

  const categoryLinks = [
    { name: 'Shop', path: '/products?search=all' },
    { name: 'New Arrivals', path: '/products?search=new' },
    { name: 'Best Sellers', path: '/products?search=all' },
    { name: 'Brands', path: '/products?search=brands' },
    { name: 'Offers', path: '/products?search=offers', color: '#ef4444' },
    { name: 'Arduino', path: '/products?search=Arduino' },
    { name: 'Sensors', path: '/products?search=Sensors' },
    { name: 'Industrial', path: '/products?search=Industrial' },
    { name: 'IoT', path: '/products?search=IoT' }
  ];

  if (isAuthPage) {
    return (
      <header style={{ background: isDarkMode ? '#0b0f19' : 'rgba(251, 253, 255, 0.9)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(228, 234, 244, 0.92)', height: '90px', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 24px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <img src={`${import.meta.env.BASE_URL}logo-2.png`} alt="BECS" style={{ width: '56px', height: '56px', objectFit: 'contain' }} />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <strong style={{ display: 'block', fontSize: '1.8rem', lineHeight: 1, letterSpacing: '-0.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: isDarkMode ? '#ffffff' : '#0f172a' }}>BECS</strong>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--accent, #e6223b)', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', marginTop: '3px' }}>STORE</span>
            </div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <BorderedIcon
              icon={isDarkMode ? FiSun : FiMoon}
              size="sm"
              variant="rounded"
              onClick={toggleTheme}
              ariaLabel="Toggle Theme"
            />
            <Link to="/" className="btn-tech btn-tech--portal">
              <span>Return to Store</span>
              <FiArrowUpRight className="btn-icon" />
            </Link>
          </div>

        </div>
      </header>
    );
  }

  return (
    <>
      <header ref={headerRef} className="desktop-only" style={{ position: 'sticky', top: 0, zIndex: 1000, background: isDarkMode ? 'rgba(11, 15, 25, 0.92)' : 'rgba(251, 253, 255, 0.90)', backdropFilter: 'blur(18px)', borderBottom: `1px solid ${isDarkMode ? 'rgba(36, 53, 86, 0.6)' : 'rgba(232, 237, 246, 0.9)'}`, boxShadow: isDarkMode ? '0 10px 30px -5px rgba(0,0,0,0.5)' : '0 10px 30px -5px rgba(0,0,0,0.06)' }}>

        {/* 1. Top Announcement Bar */}
        <div className="desktop-only" style={{ background: '#0b0f19', color: '#94a3b8', fontSize: '0.78rem', height: '38px', display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>

            {/* Left Highlights */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', fontWeight: 600 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BorderedIcon icon={FiZap} size="xs" variant="rounded" color="warning" />
                <span>Free Shipping Above ₹499</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BorderedIcon icon={FiTruck} size="xs" variant="rounded" color="info" />
                <span>Express Pan-India Delivery</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BorderedIcon icon={FiShield} size="xs" variant="rounded" color="success" />
                <span>100% Genuine Components</span>
              </span>
            </div>

            {/* Right Support & Contact */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#cbd5e1', fontWeight: 600 }}>
                <FiPhone style={{ color: 'var(--accent, #e6223b)' }} />
                <span>Support: +91 98306 40683</span>
              </span>
            </div>

          </div>
        </div>

        {/* 2. Main Header (Logo, Search, Ecosystem Actions, Utilities) */}
        <div className="container desktop-only" style={{ height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>

          {/* Logo (Left Flank) */}
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
              <img src={`${import.meta.env.BASE_URL}logo-2.png`} alt="BECS" style={{ width: '56px', height: '56px', objectFit: 'contain' }} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <strong style={{ display: 'block', fontSize: '1.8rem', lineHeight: 1, letterSpacing: '-0.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: isDarkMode ? '#ffffff' : '#0f172a' }}>BECS</strong>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--accent, #e6223b)', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', marginTop: '3px' }}>STORE</span>
              </div>
            </Link>
          </div>

          {/* Centered Modern Search Bar (Center Flank) */}
          <div ref={searchRef} style={{ flex: 1, maxWidth: '520px', margin: '0 12px', display: 'flex', justifyContent: 'center', position: 'relative' }} className="desktop-only">
            <div style={{ display: 'flex', alignItems: 'center', background: isDarkMode ? '#0b0f19' : '#fff', borderRadius: '12px', border: `1.5px solid ${searchFocused ? 'var(--accent, #e6223b)' : (isDarkMode ? '#243556' : '#cbd5e1')}`, transition: 'all 0.2s ease', overflow: 'hidden', boxShadow: searchFocused ? '0 0 0 4px rgba(230, 34, 59, 0.15)' : '0 2px 4px rgba(0,0,0,0.02)', width: '100%' }}>
              <input
                type="text"
                placeholder="Search electronics, parts, modules, Arduino..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                onFocus={() => setSearchFocused(true)}
                style={{ flex: 1, padding: '12px 18px', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.92rem', color: isDarkMode ? '#f1f5f9' : '#0f172a' }}
              />
              <button
                onClick={() => { if (searchTerm) navigate(`/products?search=${searchTerm}`); setSearchFocused(false); }}
                style={{ background: 'linear-gradient(180deg, #ea2b44 0%, #c4182f 100%)', color: '#fff', border: 'none', padding: '0 20px', height: '46px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}
                aria-label="Search"
              >
                <FiSearch style={{ fontSize: '1.15rem' }} />
              </button>
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {searchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.15 }}
                  style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', background: isDarkMode ? '#131d31' : '#fff', borderRadius: '14px', boxShadow: isDarkMode ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.12)', border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, overflow: 'hidden', zIndex: 1100 }}
                >
                  {!searchTerm ? (
                    <div style={{ padding: '16px' }}>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', marginBottom: '10px' }}>Recent Searches</div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {['Arduino Uno', 'ESP32', 'Relay Module', 'Jumper Wires'].map(t => (
                          <span key={t} onClick={() => { setSearchTerm(t); navigate(`/products?search=${t}`); setSearchFocused(false); }} style={{ padding: '6px 12px', background: isDarkMode ? '#1e293b' : '#f1f5f9', borderRadius: '20px', fontSize: '0.85rem', cursor: 'pointer', color: isDarkMode ? '#e2e8f0' : '#334155', fontWeight: 600 }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  ) : filteredSuggestions?.length > 0 ? (
                    <div>
                      <div style={{ padding: '10px 16px', background: isDarkMode ? '#0d1527' : '#f8fafc', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}`, fontSize: '0.82rem', color: isDarkMode ? '#94a3b8' : '#64748b', fontWeight: 600 }}>
                        Products matching "{searchTerm}"
                      </div>
                      {filteredSuggestions.map(product => (
                        <Link
                          key={product._id}
                          to={`/product/${product._id}`}
                          onClick={() => { setSearchFocused(false); setSearchTerm(''); }}
                          style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 16px', textDecoration: 'none', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}` }}
                          onMouseOver={e => e.currentTarget.style.background = isDarkMode ? '#1e293b' : '#f8fafc'}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                        >
                          <img src={product.image} alt={product.name} style={{ width: '42px', height: '42px', objectFit: 'contain', borderRadius: '8px', border: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}`, padding: '4px', background: isDarkMode ? '#0d1527' : '#fff' }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.92rem', color: isDarkMode ? '#f1f5f9' : '#0f172a', fontWeight: 600 }}>{product.name}</div>
                            <div style={{ fontSize: '0.78rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{product.category}</div>
                          </div>
                          <div style={{ fontWeight: 700, color: 'var(--accent, #e6223b)', fontSize: '0.95rem' }}>{formatPrice(product.price)}</div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div style={{ padding: '24px', textAlign: 'center', color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>No products found for "{searchTerm}"</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions & Ecosystem Cross-Nav (Right Flank) */}
          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '18px', flexShrink: 0 }}>

            {/* Ecosystem Links */}
            <a
              href={frontendUrl}
              className="btn-tech btn-tech--portal"
              style={{ height: '38px', padding: '0 14px', fontSize: '0.84rem' }}
              onClick={(e) => { e.preventDefault(); window.location.href = frontendUrl; }}
            >
              <span>Main Site</span>
              <FiArrowUpRight className="btn-icon" />
            </a>

            <a
              href={trainingUrl}
              className="btn-tech btn-tech--eduverse"
              style={{ height: '38px', padding: '0 14px', fontSize: '0.84rem' }}
              onClick={(e) => { e.preventDefault(); window.location.href = trainingUrl; }}
            >
              <span className="pulse-indicator" aria-hidden="true" />
              <span>BECS Eduverse</span>
              <FiArrowUpRight className="btn-icon" style={{ opacity: 0.85 }} />
            </a>

            {/* Utility Toggles */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '4px' }}>
              <BorderedIcon
                icon={isDarkMode ? FiSun : FiMoon}
                size="sm"
                variant="rounded"
                onClick={toggleTheme}
                ariaLabel="Toggle Theme"
              />

              <Link to="/notifications" title="Notifications">
                <BorderedIcon icon={FiBell} size="sm" variant="rounded" badge={2} />
              </Link>

              <Link to="/wishlist" title="Wishlist">
                <BorderedIcon icon={FiHeart} size="sm" variant="rounded" badge={wishlistItems?.length || undefined} />
              </Link>

              <Link to="/cart" title="Shopping Cart">
                <BorderedIcon icon={FiShoppingCart} size="sm" variant="rounded" badge={cartSummary?.quantity || undefined} />
              </Link>
            </div>

            {/* User Profile / Auth */}
            {user ? (
              <div ref={profileRef} style={{ position: 'relative', marginLeft: '2px' }}>
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '8px'
                  }}
                  aria-label="Account Menu"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="Avatar" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent, #ea2b44), #b91c1c)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 'bold', boxShadow: '0 4px 14px rgba(230, 34, 59, 0.28)' }}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.15 }}
                      style={{ position: 'absolute', top: '100%', right: 0, marginTop: '12px', background: isDarkMode ? '#131d31' : '#fff', width: '240px', borderRadius: '14px', boxShadow: isDarkMode ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.12)', border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, padding: '8px 0', zIndex: 1100 }}
                    >
                      <div style={{ padding: '12px 20px 14px', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}`, marginBottom: '6px' }}>
                        <strong style={{ display: 'block', color: isDarkMode ? '#ffffff' : '#0f172a', fontSize: '0.95rem' }}>{user.name}</strong>
                        <span style={{ color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.8rem' }}>{user.email}</span>
                      </div>
                      {[
                        { icon: FiUser, label: 'My Profile', path: '/profile' },
                        { icon: FiPackage, label: 'Orders', path: '/orders' },
                        { icon: FiHeart, label: 'Wishlist', path: '/wishlist' },
                        { icon: FiMapPin, label: 'Saved Addresses', path: '/profile' }
                      ].map(link => (
                        <Link key={link.label} to={link.path} onClick={() => setShowDropdown(false)} style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', textDecoration: 'none', color: isDarkMode ? '#e2e8f0' : '#334155', gap: '12px', fontSize: '0.92rem', fontWeight: 600 }} onMouseOver={e => e.currentTarget.style.background = isDarkMode ? '#1e293b' : '#f8fafc'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                          <BorderedIcon icon={link.icon} size="xs" variant="rounded" color="ghost" />
                          <span>{link.label}</span>
                        </Link>
                      ))}
                      <div style={{ borderTop: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}`, margin: '6px 0 0', paddingTop: '6px' }}>
                        <button onClick={() => { handleLogout(); setShowDropdown(false); }} style={{ width: '100%', textAlign: 'left', padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.92rem' }} onMouseOver={e => e.currentTarget.style.background = isDarkMode ? 'rgba(239, 68, 68, 0.15)' : '#fef2f2'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                          <BorderedIcon icon={FiLogOut} size="xs" variant="rounded" color="danger" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-tech btn-tech--solid" style={{ height: '38px', padding: '0 16px', fontSize: '0.84rem' }}>
                <span>Login</span>
                <FiArrowUpRight className="btn-icon" />
              </Link>
            )}
          </div>
        </div>

        {/* 3. Category Navigation (Desktop) */}
        <div className="desktop-only" style={{ borderTop: `1px solid ${isDarkMode ? 'rgba(36, 53, 86, 0.6)' : 'rgba(228, 234, 244, 0.8)'}`, background: isDarkMode ? 'rgba(11, 15, 25, 0.6)' : 'rgba(255, 255, 255, 0.7)' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', padding: '0 24px', position: 'relative', height: '52px' }}>

            <div
              onClick={() => setShowMegaMenu(!showMegaMenu)}
              ref={megaMenuRef}
              style={{ padding: '0 20px 0 0', height: '100%', cursor: 'pointer', fontWeight: 700, color: showMegaMenu ? 'var(--accent, #e6223b)' : (isDarkMode ? '#ffffff' : '#0f172a'), display: 'flex', alignItems: 'center', gap: '8px', borderRight: `1px solid ${isDarkMode ? '#243556' : '#f1f5f9'}`, marginRight: '20px', transition: 'color 0.2s', fontSize: '0.92rem' }}
            >
              <BorderedIcon icon={showMegaMenu ? FiX : FiMenu} size="xs" variant="rounded" color="ghost" />
              <span>All Categories</span>
            </div>

            <nav style={{ display: 'flex', alignItems: 'center', gap: '28px', height: '100%' }}>
              {categoryLinks.map(link => {
                const isActive = location.search === link.path.split('?')[1];
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={closeMegaMenu}
                    className={`store-nav-link ${isActive ? 'active' : ''}`}
                    style={link.color ? { color: link.color } : {}}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </nav>

            {/* Mega Menu Overlay inside relative container of header */}
            <AnimatePresence>
              {showMegaMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }}
                  style={{ position: 'absolute', top: '100%', left: '24px', right: '24px', background: isDarkMode ? '#131d31' : '#fff', boxShadow: isDarkMode ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.1)', border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, borderTop: 'none', padding: '32px', zIndex: 1200, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', borderRadius: '0 0 16px 16px', cursor: 'default' }}
                >
                  {megaMenuCategories.map((cat, idx) => (
                    <div key={idx}>
                      <h4 style={{ fontSize: '1.05rem', color: isDarkMode ? '#ffffff' : '#0f172a', marginBottom: '20px', fontWeight: 800 }}>{cat.title}</h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {cat.items.map(item => (
                          <li key={item}>
                            <Link to={`/products?search=${item}`} onClick={closeMegaMenu} style={{ color: isDarkMode ? '#94a3b8' : '#64748b', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent, #e6223b)'} onMouseOut={e => e.currentTarget.style.color = isDarkMode ? '#94a3b8' : '#64748b'}>{item}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Highlights Column */}
                  <div style={{ background: isDarkMode ? '#0d1527' : '#f8fafc', padding: '24px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h4 style={{ fontSize: '1.05rem', color: isDarkMode ? '#ffffff' : '#0f172a', fontWeight: 800, margin: 0 }}>Discover</h4>
                    <Link to="/products?search=trending" onClick={closeMegaMenu} style={{ textDecoration: 'none', color: 'var(--accent, #e6223b)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BorderedIcon icon={FiStar} size="xs" variant="rounded" color="primary" />
                      <span>Featured Products</span>
                    </Link>
                    <Link to="/products?search=deals" onClick={closeMegaMenu} style={{ textDecoration: 'none', color: '#ef4444', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BorderedIcon icon={FiTag} size="xs" variant="rounded" color="danger" />
                      <span>Best Deals</span>
                    </Link>
                    <Link to="/products?search=new" onClick={closeMegaMenu} style={{ textDecoration: 'none', color: '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BorderedIcon icon={FiAward} size="xs" variant="rounded" color="success" />
                      <span>New Arrivals</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </header>

      {/* 4. Mobile Top Header */}
      <div className="mobile-only" style={{ background: isDarkMode ? '#0b0f19' : 'rgba(251, 253, 255, 0.95)', padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, backdropFilter: 'blur(12px)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <img src={`${import.meta.env.BASE_URL}logo-2.png`} alt="BECS" style={{ width: '42px', height: '42px', objectFit: 'contain' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <strong style={{ display: 'block', fontSize: '1.4rem', lineHeight: 1, letterSpacing: '-0.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: isDarkMode ? '#ffffff' : '#0f172a' }}>BECS</strong>
            <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--accent, #e6223b)', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>STORE</span>
          </div>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BorderedIcon
            icon={isDarkMode ? FiSun : FiMoon}
            size="sm"
            variant="rounded"
            onClick={toggleTheme}
            ariaLabel="Toggle Theme"
          />
          <Link to="/cart">
            <BorderedIcon icon={FiShoppingCart} size="sm" variant="rounded" badge={cartSummary?.quantity || undefined} />
          </Link>
          <button onClick={() => setIsMobileMenuOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', fontSize: '1.5rem', color: isDarkMode ? '#f1f5f9' : '#0f172a', display: 'flex', alignItems: 'center' }}>
            ☰
          </button>
        </div>
      </div>

      {/* 5. Mobile Bottom Navigation Bar */}
      <div className="mobile-only" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: isDarkMode ? '#131d31' : '#fff', borderTop: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '8px 0', zIndex: 999, boxShadow: '0 -4px 10px rgba(0,0,0,0.05)' }}>
        {[
          { icon: FiHome, label: 'Home', path: '/' },
          { icon: FiMenu, label: 'Categories', action: () => setIsMobileMenuOpen(true) },
          { icon: FiHeart, label: 'Wishlist', path: '/wishlist', count: wishlistItems?.length },
          { icon: FiShoppingCart, label: 'Cart', path: '/cart', count: cartSummary?.quantity },
          { icon: FiUser, label: 'Account', path: user ? '/profile' : '/login' }
        ].map(item => (
          item.path ? (
            <Link key={item.label} to={item.path} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: location.pathname === item.path ? 'var(--accent, #e6223b)' : (isDarkMode ? '#94a3b8' : '#64748b'), gap: '2px' }}>
              <BorderedIcon icon={item.icon} size="xs" variant="rounded" badge={item.count || undefined} />
              <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>{item.label}</span>
            </Link>
          ) : (
            <button key={item.label} onClick={item.action} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'none', border: 'none', color: isDarkMode ? '#94a3b8' : '#64748b', cursor: 'pointer', gap: '2px' }}>
              <BorderedIcon icon={item.icon} size="xs" variant="rounded" />
              <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>{item.label}</span>
            </button>
          )
        ))}
      </div>

      {/* 6. Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', zIndex: 1100, backdropFilter: 'blur(4px)' }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: 0.3 }}
              style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '85%', maxWidth: '320px', background: isDarkMode ? '#0b0f19' : '#fff', zIndex: 1101, display: 'flex', flexDirection: 'column', boxShadow: '20px 0 40px rgba(0,0,0,0.1)' }}
            >
              <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={`${import.meta.env.BASE_URL}logo-2.png`} alt="BECS" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '1.3rem', lineHeight: 1, letterSpacing: '-0.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: isDarkMode ? '#ffffff' : '#0f172a' }}>BECS</strong>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--accent, #e6223b)', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>STORE</span>
                  </div>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} style={{ background: isDarkMode ? '#1e293b' : '#f1f5f9', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: isDarkMode ? '#f1f5f9' : '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiX style={{ fontSize: '1.1rem' }} />
                </button>
              </div>

              <div style={{ padding: '16px 20px', borderBottom: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', background: isDarkMode ? '#131d31' : '#f1f5f9', borderRadius: '12px', padding: '0 14px' }}>
                  <FiSearch style={{ fontSize: '1.1rem', color: '#94a3b8', marginRight: '8px' }} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { setIsMobileMenuOpen(false); navigate(`/products?search=${searchTerm}`); } }}
                    style={{ width: '100%', padding: '10px 0', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.92rem', color: isDarkMode ? '#f1f5f9' : '#0f172a' }}
                  />
                </div>
              </div>

              <nav style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto' }}>
                <a
                  href={frontendUrl}
                  onClick={(e) => { e.preventDefault(); window.location.href = frontendUrl; }}
                  className="btn-tech btn-tech--portal"
                  style={{ width: '100%', height: '42px', justifyContent: 'space-between' }}
                >
                  <span>Main Website</span>
                  <FiArrowUpRight className="btn-icon" />
                </a>

                <a
                  href={trainingUrl}
                  onClick={(e) => { e.preventDefault(); window.location.href = trainingUrl; }}
                  className="btn-tech btn-tech--eduverse"
                  style={{ width: '100%', height: '42px', justifyContent: 'space-between' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="pulse-indicator" aria-hidden="true" />
                    <span>BECS Eduverse</span>
                  </div>
                  <FiArrowUpRight className="btn-icon" />
                </a>

                <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginTop: '12px' }}>Categories</div>
                {megaMenuCategories.map(cat => (
                  <Link key={cat.title} to={`/products?search=${cat.title}`} onClick={() => setIsMobileMenuOpen(false)} style={{ color: isDarkMode ? '#e2e8f0' : '#0f172a', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', padding: '4px 0' }}>{cat.title}</Link>
                ))}

                <button
                  type="button"
                  onClick={() => { toggleTheme(); setIsMobileMenuOpen(false); }}
                  className="btn-tech btn-tech--portal"
                  style={{ width: '100%', height: '42px', marginTop: '16px', gap: '8px' }}
                >
                  <BorderedIcon icon={isDarkMode ? FiSun : FiMoon} size="xs" variant="rounded" color="ghost" />
                  <span>Toggle {isDarkMode ? 'Light' : 'Dark'} Mode</span>
                </button>
              </nav>

              <div style={{ padding: '20px', borderTop: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`, background: isDarkMode ? '#131d31' : '#f8fafc' }}>
                {!user ? (
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="btn-tech btn-tech--solid" style={{ width: '100%', height: '44px', display: 'flex' }}>Sign In / Register</Link>
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                      <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent, #ea2b44), #b91c1c)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: isDarkMode ? '#ffffff' : '#0f172a', fontSize: '1rem' }}>{user.name}</div>
                        <div style={{ fontSize: '0.8rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{user.email}</div>
                      </div>
                    </div>
                    <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} style={{ width: '100%', padding: '12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.92rem' }}>Logout</button>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
