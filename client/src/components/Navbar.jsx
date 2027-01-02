import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = location.pathname === '/';
  const isLogin = location.pathname === '/login';
  const isProfile = location.pathname === '/profile';

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/" onClick={scrollToTop} style={styles.brand}>
          <span style={styles.brandBadge}>PT</span>
          <span style={styles.brandText}>PeerTutor</span>
        </Link>

        {user ? (
          <div style={styles.centerLinks}>
            <Link
              to="/"
              onClick={scrollToTop}
              style={{
                ...styles.navLink,
                ...(isHome ? styles.navLinkActive : {}),
              }}
            >
              Home
            </Link>
            <Link
              to="/profile"
              style={{
                ...styles.navLink,
                ...(isProfile ? styles.navLinkActive : {}),
              }}
            >
              Profile &amp; Bio
            </Link>
          </div>
        ) : (
          <div style={styles.centerLinks}>
            <Link
              to="/"
              onClick={scrollToTop}
              style={{
                ...styles.navLink,
                ...(isHome ? styles.navLinkActive : {}),
              }}
            >
              Home
            </Link>
            <a href="/#how-it-works" style={styles.navLink}>
              How It Works
            </a>
            <a href="/#modules" style={styles.navLink}>
              Modules
            </a>
          </div>
        )}

        <div style={styles.actions}>
          {!user ? (
            <>
              <Link
                to="/login"
                style={{
                  ...styles.signInBtn,
                  ...(isLogin ? styles.signInBtnActive : {}),
                }}
              >
                Sign In
              </Link>
              <Link to="/register" style={styles.getStartedBtn}>
                Get Started Free
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile" style={styles.userBadge}>
                Hi, {user.name}
              </Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  nav: {
    width: '100%',
    height: '64px',
    padding: '0 2.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.55rem',
    textDecoration: 'none',
  },
  brandBadge: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
  brandText: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  centerLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  navLink: {
    color: '#475569',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.92rem',
    padding: '0.4rem 0.75rem',
    borderRadius: '8px',
  },
  navLinkActive: {
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontWeight: '600',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  signInBtn: {
    backgroundColor: '#ffffff',
    color: '#0f172a',
    border: '1px solid #e2e8f0',
    padding: '0.48rem 1rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  signInBtnActive: {
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    borderColor: '#bfdbfe',
  },
  getStartedBtn: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '0.52rem 1.1rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  userBadge: {
    backgroundColor: '#eff6ff',
    color: '#1d4ed8',
    padding: '0.35rem 0.85rem',
    borderRadius: '999px',
    fontWeight: '600',
    fontSize: '0.88rem',
    textDecoration: 'none',
  },
  logoutBtn: {
    padding: '0.45rem 0.9rem',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.88rem',
  },
};

export default Navbar;