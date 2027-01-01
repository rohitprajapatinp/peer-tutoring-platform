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
    <div style={styles.pageGrid}>
      {/* Left Brand & Figma Illustration Panel */}
      <div style={styles.leftPanel}>
        <div style={styles.leftInner}>
          <span style={styles.badge}>PEER TUTORING PLATFORM</span>
          <h1 style={styles.heroTitle}>
            Learn Together.{' '}
            <span style={styles.blueText}>Match Transparently.</span>
          </h1>
          <p style={styles.heroSub}>
            Open campus peer support with clear weighted match scores and zero
            commission fees.
          </p>

          <img
            src="/auth-study.png"
            alt="University students studying together"
            style={styles.illustration}
          />

          <div style={styles.trustRow}>
            <span>Zero Hidden Rankings</span>
            <span>|</span>
            <span>Weekly Timetable Sync</span>
            <span>|</span>
            <span>Cold-Start Fair</span>
          </div>
        </div>
      </div>

      {/* Right Login Card */}
      <div style={styles.rightPanel}>
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2 style={styles.title}>Welcome back</h2>
          <p style={styles.subtitle}>
            Sign in to access your learner dashboard, tutor schedule, and match scores.
          </p>

          {error && <div style={styles.error}>{error}</div>}

          <label style={styles.label}>University Email</label>
          <input
            type="email"
            placeholder="student@university.edu"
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
            {loading ? 'Signing In...' : <>Sign In &rarr;</>}
          </button>

          <p style={styles.footerText}>
            Don&apos;t have an account?{' '}
            <Link to="/register" style={styles.link}>
              Create free account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  pageGrid: {
    minHeight: 'calc(100vh - 65px)',
    display: 'flex',
    flexWrap: 'wrap',
  },
  leftPanel: {
    flex: '1 1 420px',
    backgroundColor: '#eff6ff',
    padding: '2.5rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftInner: {
    maxWidth: '470px',
    width: '100%',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#ffffff',
    border: '1px solid #dbeafe',
    color: '#2563eb',
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.28rem 0.75rem',
    borderRadius: '999px',
    marginBottom: '0.85rem',
  },
  heroTitle: {
    fontSize: '2.1rem',
    lineHeight: '1.15',
    margin: '0 0 0.65rem',
    color: '#0f172a',
  },
  blueText: {
    color: '#2563eb',
  },
  heroSub: {
    color: '#475569',
    fontSize: '0.94rem',
    lineHeight: '1.5',
    margin: '0 0 1.15rem',
  },
  illustration: {
    display: 'block',
    width: 'calc(100% + 28px)',
    marginLeft: '-14px',
    height: 'auto',
    marginBottom: '0.5rem',
  },
  trustRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#475569',
  },
  rightPanel: {
    flex: '1 1 420px',
    backgroundColor: '#ffffff',
    padding: '2.5rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '14px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.05)',
  },
  title: { margin: '0 0 0.35rem', color: '#0f172a', fontSize: '1.55rem' },
  subtitle: { margin: '0 0 1.35rem', color: '#64748b', fontSize: '0.9rem', lineHeight: '1.45' },
  error: {
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    padding: '0.65rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.88rem',
  },
  label: {
    display: 'block',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.4rem',
  },
  input: {
    width: '100%',
    padding: '0.7rem 0.85rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
  },
  button: {
    width: '100%',
    padding: '0.78rem',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '0.25rem',
  },
  footerText: { textAlign: 'center', marginTop: '1.15rem', fontSize: '0.88rem', color: '#64748b' },
  link: { color: '#2563eb', fontWeight: '600', textDecoration: 'none' },
};

export default LoginPage;