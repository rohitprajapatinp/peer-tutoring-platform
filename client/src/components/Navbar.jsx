import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>PeerTutor</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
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
    backgroundColor: '#1F497D',
    color: '#ffffff',
  },
  logo: { margin: 0, fontSize: '1.4rem' },
  links: { display: 'flex', gap: '1.5rem' },
  link: { color: '#ffffff', textDecoration: 'none', fontWeight: 'bold' },
};

export default Navbar;