import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>PeerTutor</Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {!user ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.registerBtn}>Get Started</Link>
          </>
        ) : (
          <>
            <span style={styles.userName}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
  },
  logo: { margin: 0, fontSize: '1.3rem', fontWeight: 'bold', color: '#0f766e', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '1.25rem' },
  link: { color: '#334155', textDecoration: 'none', fontWeight: '500' },
  registerBtn: {
    backgroundColor: '#0f766e',
    color: '#ffffff',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  userName: { color: '#0f766e', fontWeight: '600' },
  logoutBtn: {
    padding: '0.45rem 0.9rem',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
    fontWeight: '600',
  },
};

export default Navbar;