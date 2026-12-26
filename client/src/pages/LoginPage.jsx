import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

const LoginPage = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      return setError('Please enter both email and password.');
    }

    try {
      setLoading(true);
      const res = await API.post('/auth/login', {
        email: email.trim(),
        password,
      });

      onAuthSuccess(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Sign in to manage your skills and sessions.</p>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>University Email</label>
        <input
          type="email"
          placeholder="r.prajapati@wlv.ac.uk"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Signing In...' : 'Sign In'}
        </button>

        <p style={styles.footerText}>
          Don&apos;t have an account? <Link to="/register" style={styles.link}>Create one</Link>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '3rem 1rem' },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
  },
  title: { margin: '0 0 0.25rem', color: '#0f172a' },
  subtitle: { margin: '0 0 1.25rem', color: '#64748b', fontSize: '0.9rem' },
  error: {
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    padding: '0.65rem',
    borderRadius: '6px',
    marginBottom: '1rem',
    fontSize: '0.88rem',
  },
  label: { display: 'block', fontSize: '0.88rem', fontWeight: '600', marginBottom: '0.35rem' },
  input: {
    width: '100%',
    padding: '0.65rem',
    marginBottom: '1rem',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#0f766e',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  footerText: { textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' },
  link: { color: '#0f766e', fontWeight: '600', textDecoration: 'none' },
};

export default LoginPage;