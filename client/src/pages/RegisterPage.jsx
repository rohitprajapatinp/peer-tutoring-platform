import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

const RegisterPage = ({ onAuthSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLearner, setIsLearner] = useState(true);
  const [isTutor, setIsTutor] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const role = [];
    if (isLearner) role.push('learner');
    if (isTutor) role.push('tutor');

    if (!name.trim() || !email.trim() || !password) {
      return setError('Please enter your full name, email, and password.');
    }
    if (password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }
    if (role.length === 0) {
      return setError('Please select Learner, Tutor, or both.');
    }

    try {
      setLoading(true);
      const res = await API.post('/auth/register', {
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });

      onAuthSuccess(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Is the server running?');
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

      {/* Right Register Card */}
      <div style={styles.rightPanel}>
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2 style={styles.title}>Create Student Account</h2>
          <p style={styles.subtitle}>
            Join as a learner, tutor, or both inside one profile.
          </p>

          {error && <div style={styles.error}>{error}</div>}

          <label style={styles.label}>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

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
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>I want to join as (select one or both):</label>
          <div style={styles.rolesRow}>
            <label
              style={{
                ...styles.roleCard,
                ...(isLearner ? styles.roleCardActive : {}),
              }}
            >
              <input
                type="checkbox"
                checked={isLearner}
                onChange={(e) => setIsLearner(e.target.checked)}
              />
              <div>
                <div style={styles.roleTitle}>Learner</div>
                <div style={styles.roleSub}>Find peer tutors</div>
              </div>
            </label>

            <label
              style={{
                ...styles.roleCard,
                ...(isTutor ? styles.roleCardActive : {}),
              }}
            >
              <input
                type="checkbox"
                checked={isTutor}
                onChange={(e) => setIsTutor(e.target.checked)}
              />
              <div>
                <div style={styles.roleTitle}>Tutor</div>
                <div style={styles.roleSub}>Offer subjects</div>
              </div>
            </label>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Creating Account...' : <>Create Account &rarr;</>}
          </button>

          <p style={styles.footerText}>
            Already have an account?{' '}
            <Link to="/login" style={styles.link}>
              Sign In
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
    maxWidth: '430px',
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '14px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.05)',
  },
  title: { margin: '0 0 0.35rem', color: '#0f172a', fontSize: '1.55rem' },
  subtitle: { margin: '0 0 1.3rem', color: '#64748b', fontSize: '0.9rem' },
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
    fontSize: '0.86rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.4rem',
  },
  input: {
    width: '100%',
    padding: '0.68rem 0.85rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.94rem',
  },
  rolesRow: {
    display: 'flex',
    gap: '0.75rem',
    marginBottom: '1.25rem',
  },
  roleCard: {
    flex: 1,
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.55rem',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
  },
  roleCardActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  roleTitle: {
    fontWeight: '600',
    fontSize: '0.88rem',
    color: '#0f172a',
  },
  roleSub: {
    fontSize: '0.76rem',
    color: '#64748b',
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
  },
  footerText: { textAlign: 'center', marginTop: '1.1rem', fontSize: '0.88rem', color: '#64748b' },
  link: { color: '#2563eb', fontWeight: '600', textDecoration: 'none' },
};

export default RegisterPage;