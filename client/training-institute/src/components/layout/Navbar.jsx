import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationCenter from '../common/NotificationCenter';
import BorderedIcon from '../common/BorderedIcon';
import { 
  FiSun, FiMoon, FiAward, FiStar, FiZap, FiPhone, FiMenu, FiX, 
  FiArrowUpRight, FiArrowRight, FiChevronDown, FiBookOpen, 
  FiTarget, FiFileText, FiUsers, FiCompass, FiCpu 
} from 'react-icons/fi';

const Navbar = () => {
  const { user, handleLogout, isDarkMode, setIsDarkMode } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAcademicsOpen, setIsAcademicsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isMobileAcademicsOpen, setIsMobileAcademicsOpen] = useState(false);
  const [isMobileSupportOpen, setIsMobileSupportOpen] = useState(false);

  const academicsDropdownRef = useRef(null);
  const supportDropdownRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'https://www.becsofficial.com';
  const ecommerceUrl = import.meta.env.VITE_ECOMMERCE_URL || 'https://store.becsofficial.com';
  const baseUrl = import.meta.env.BASE_URL || '/';

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (academicsDropdownRef.current && !academicsDropdownRef.current.contains(event.target)) {
        setIsAcademicsOpen(false);
      }
      if (supportDropdownRef.current && !supportDropdownRef.current.contains(event.target)) {
        setIsSupportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (e, path, targetId = null) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setIsAcademicsOpen(false);
    setIsSupportOpen(false);

    if (location.pathname !== path) {
      navigate(path);
      // Delay to allow navigation to complete before scrolling
      if (targetId) {
        setTimeout(() => {
          scrollToElement(targetId);
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      if (targetId) {
        scrollToElement(targetId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const scrollToElement = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const onLogout = () => {
    handleLogout();
    navigate('/');
  };

  return (
    <>
      <div className="top-strip">
        <div className="marquee-container">
          <div className="marquee-content">
            <span className="top-strip-item">
              <FiAward className="top-strip-icon" />
              <span>Enroll Now for the 2026-27 Sessions!</span>
            </span>
            <span className="top-strip-item">
              <FiStar className="top-strip-icon" />
              <span>Congratulations to our students for outstanding results!</span>
            </span>
            <span className="top-strip-item">
              <FiZap className="top-strip-icon" />
              <span>Exclusive Scholarships Available.</span>
            </span>
            <span className="top-strip-item">
              <FiPhone className="top-strip-icon" />
              <span>Call us at +91 98306 40683 for free counseling.</span>
            </span>
            {/* Duplicated for smooth infinite marquee looping */}
            <span className="top-strip-item">
              <FiAward className="top-strip-icon" />
              <span>Enroll Now for the 2026-27 Sessions!</span>
            </span>
            <span className="top-strip-item">
              <FiStar className="top-strip-icon" />
              <span>Congratulations to our students for outstanding results!</span>
            </span>
            <span className="top-strip-item">
              <FiZap className="top-strip-icon" />
              <span>Exclusive Scholarships Available.</span>
            </span>
            <span className="top-strip-item">
              <FiPhone className="top-strip-icon" />
              <span>Call us at +91 98306 40683 for free counseling.</span>
            </span>
          </div>
        </div>
      </div>
      <nav className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
            <img src={`${baseUrl}logo-2.png`} alt="BECS Eduverse Logo" className="brand-logo" />
            <div className="brand-text-container">
              <strong className="brand-text">BECS</strong>
              <span className="brand-subtext">EDUVERSE</span>
            </div>
          </Link>

          {/* Desktop Nav Links: Consolidated into Sets */}
          <div className="nav-links">
            <a href="#home" className="nav-item" onClick={(e) => handleNavClick(e, '/', 'home')}>Home</a>

            {/* Set 1: Academics & Learning Dropdown */}
            <div
              className="nav-dropdown-wrapper"
              ref={academicsDropdownRef}
              onMouseEnter={() => setIsAcademicsOpen(true)}
              onMouseLeave={() => setIsAcademicsOpen(false)}
            >
              <button
                type="button"
                className={`nav-dropdown-link ${isAcademicsOpen ? 'active' : ''}`}
                onClick={() => setIsAcademicsOpen(!isAcademicsOpen)}
                aria-expanded={isAcademicsOpen}
                aria-haspopup="true"
              >
                <span>Academics</span>
                <FiChevronDown className={`nav-chevron ${isAcademicsOpen ? 'open' : ''}`} />
              </button>

              {isAcademicsOpen && (
                <div className="nav-dropdown-card">
                  <a
                    href="#programs"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'programs')}
                  >
                    <FiBookOpen className="dropdown-item-icon" />
                    <span>Programs & Courses</span>
                  </a>
                  <a
                    href="#journey"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'journey')}
                  >
                    <FiTarget className="dropdown-item-icon" />
                    <span>Learning Methodology</span>
                  </a>
                  <a
                    href="#tests"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'tests')}
                  >
                    <FiFileText className="dropdown-item-icon" />
                    <span>Practice & Mock Tests</span>
                  </a>
                  <a
                    href="#personalized"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'personalized')}
                  >
                    <FiCpu className="dropdown-item-icon" />
                    <span>AI Adaptive Learning</span>
                  </a>
                </div>
              )}
            </div>

            {/* Set 2: Student Guidance & Support Dropdown */}
            <div
              className="nav-dropdown-wrapper"
              ref={supportDropdownRef}
              onMouseEnter={() => setIsSupportOpen(true)}
              onMouseLeave={() => setIsSupportOpen(false)}
            >
              <button
                type="button"
                className={`nav-dropdown-link ${isSupportOpen ? 'active' : ''}`}
                onClick={() => setIsSupportOpen(!isSupportOpen)}
                aria-expanded={isSupportOpen}
                aria-haspopup="true"
              >
                <span>Student Support</span>
                <FiChevronDown className={`nav-chevron ${isSupportOpen ? 'open' : ''}`} />
              </button>

              {isSupportOpen && (
                <div className="nav-dropdown-card">
                  <a
                    href="#mentorship"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'mentorship')}
                  >
                    <FiUsers className="dropdown-item-icon" />
                    <span>1-on-1 Mentorship</span>
                  </a>
                  <a
                    href="#counselling"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'counselling')}
                  >
                    <FiCompass className="dropdown-item-icon" />
                    <span>Career Counselling</span>
                  </a>
                  <a
                    href="#scholarship"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'scholarship')}
                  >
                    <FiAward className="dropdown-item-icon" />
                    <span>BNSE Scholarships</span>
                  </a>
                  <a
                    href="#about"
                    className="dropdown-item"
                    onClick={(e) => handleNavClick(e, '/', 'about')}
                  >
                    <FiStar className="dropdown-item-icon" />
                    <span>About Eduverse</span>
                  </a>
                </div>
              )}
            </div>
          </div>
          <div className="nav-actions" style={{ gap: '10px', alignItems: 'center' }}>
            <BorderedIcon
              icon={isDarkMode ? FiSun : FiMoon}
              size="sm"
              variant="rounded"
              onClick={() => setIsDarkMode(!isDarkMode)}
              ariaLabel="Toggle Theme"
            />
            <a
              href={frontendUrl}
              className="btn-tech btn-tech--portal desktop-only"
              style={{ height: '38px', padding: '0 14px', fontSize: '0.84rem' }}
              onClick={(e) => { e.preventDefault(); window.location.href = frontendUrl; }}
            >
              <span>Main Site</span>
              <FiArrowUpRight className="btn-icon" />
            </a>
            <a
              href={ecommerceUrl}
              className="btn-tech btn-tech--portal desktop-only"
              style={{ height: '38px', padding: '0 14px', fontSize: '0.84rem' }}
              onClick={(e) => { e.preventDefault(); window.location.href = ecommerceUrl; }}
            >
              <span>BECS Store</span>
              <FiArrowUpRight className="btn-icon" />
            </a>
            {user ? (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <NotificationCenter />
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Link to="/dashboard" className="btn-tech btn-tech--solid" style={{ height: '38px', padding: '0 14px', fontSize: '0.84rem' }}>
                    <span>Dashboard</span>
                    <FiArrowRight className="btn-icon" />
                  </Link>
                  <button className="btn-tech btn-tech--outline" onClick={onLogout} style={{ height: '38px', padding: '0 12px', fontSize: '0.84rem' }}>
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-tech btn-tech--solid" style={{ height: '38px', padding: '0 16px', fontSize: '0.88rem' }}>
                <span className="pulse-indicator" aria-hidden="true" />
                <span>Portal Login</span>
                <FiArrowRight className="btn-icon" />
              </Link>
            )}
            <button
              type="button"
              className="hamburger-btn mobile-only"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      <div className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={`${baseUrl}logo-2.png`} alt="BECS Eduverse Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <div>
              <strong style={{ display: 'block', fontSize: '1.3rem', lineHeight: 1, letterSpacing: '-0.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: isDarkMode ? '#ffffff' : '#0f172a' }}>BECS</strong>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--accent, #e6223b)', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>EDUVERSE</span>
            </div>
          </div>
          <button className="close-btn" onClick={() => setIsMobileMenuOpen(false)}>✕</button>
        </div>
        <nav className="mobile-nav">
          <a
            href={frontendUrl}
            onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); window.location.href = frontendUrl; }}
            className="btn-tech btn-tech--portal"
            style={{ width: '100%', height: '42px', justifyContent: 'space-between', marginBottom: '8px' }}
          >
            <span>Main Website</span>
            <FiArrowUpRight className="btn-icon" />
          </a>
          <a
            href={ecommerceUrl}
            onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); window.location.href = ecommerceUrl; }}
            className="btn-tech btn-tech--portal"
            style={{ width: '100%', height: '42px', justifyContent: 'space-between', marginBottom: '14px' }}
          >
            <span>BECS Store</span>
            <FiArrowUpRight className="btn-icon" />
          </a>

          <a href="#home" onClick={(e) => handleNavClick(e, '/', 'home')}>Home</a>

          {/* Mobile Set 1: Academics & Learning Accordion */}
          <div className="mobile-nav-group">
            <button
              type="button"
              className="mobile-nav-group-trigger"
              onClick={() => setIsMobileAcademicsOpen(!isMobileAcademicsOpen)}
            >
              <span>Academics</span>
              <FiChevronDown className={`nav-chevron ${isMobileAcademicsOpen ? 'open' : ''}`} />
            </button>
            {isMobileAcademicsOpen && (
              <div className="mobile-nav-subitems">
                <a href="#programs" onClick={(e) => handleNavClick(e, '/', 'programs')}>
                  <FiBookOpen /> <span>Programs & Courses</span>
                </a>
                <a href="#journey" onClick={(e) => handleNavClick(e, '/', 'journey')}>
                  <FiTarget /> <span>Learning Methodology</span>
                </a>
                <a href="#tests" onClick={(e) => handleNavClick(e, '/', 'tests')}>
                  <FiFileText /> <span>Practice & Mock Tests</span>
                </a>
                <a href="#personalized" onClick={(e) => handleNavClick(e, '/', 'personalized')}>
                  <FiCpu /> <span>AI Adaptive Learning</span>
                </a>
              </div>
            )}
          </div>

          {/* Mobile Set 2: Student Guidance & Support Accordion */}
          <div className="mobile-nav-group">
            <button
              type="button"
              className="mobile-nav-group-trigger"
              onClick={() => setIsMobileSupportOpen(!isMobileSupportOpen)}
            >
              <span>Student Support</span>
              <FiChevronDown className={`nav-chevron ${isMobileSupportOpen ? 'open' : ''}`} />
            </button>
            {isMobileSupportOpen && (
              <div className="mobile-nav-subitems">
                <a href="#mentorship" onClick={(e) => handleNavClick(e, '/', 'mentorship')}>
                  <FiUsers /> <span>1-on-1 Mentorship</span>
                </a>
                <a href="#counselling" onClick={(e) => handleNavClick(e, '/', 'counselling')}>
                  <FiCompass /> <span>Career Counselling</span>
                </a>
                <a href="#scholarship" onClick={(e) => handleNavClick(e, '/', 'scholarship')}>
                  <FiAward /> <span>BNSE Scholarships</span>
                </a>
                <a href="#about" onClick={(e) => handleNavClick(e, '/', 'about')}>
                  <FiStar /> <span>About Eduverse</span>
                </a>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn-tech btn-tech--portal"
            onClick={() => { setIsDarkMode(!isDarkMode); setIsMobileMenuOpen(false); }}
            style={{ marginTop: '16px', width: '100%', height: '42px', gap: '8px' }}
          >
            <BorderedIcon icon={isDarkMode ? FiSun : FiMoon} size="xs" variant="rounded" color="ghost" />
            <span>Toggle {isDarkMode ? 'Light' : 'Dark'} Mode</span>
          </button>

          {!user ? (
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-tech btn-tech--solid"
              style={{ marginTop: '12px', width: '100%', height: '44px', display: 'flex' }}
            >
              <span className="pulse-indicator" aria-hidden="true" />
              <span>Portal Login</span>
              <FiArrowRight className="btn-icon" />
            </Link>
          ) : (
            <Link
              to="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-tech btn-tech--solid"
              style={{ marginTop: '12px', width: '100%', height: '44px', display: 'flex' }}
            >
              <span>Student Dashboard</span>
              <FiArrowRight className="btn-icon" />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;
