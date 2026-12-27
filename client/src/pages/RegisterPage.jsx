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

    // Building role array matching backend User schema
    const role = [];
    if (isLearner) role.push('learner');
    if (isTutor) role.push('tutor');

    // Simple client validation (NFR-12)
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
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Create Student Account</h2>
        <p style={styles.subtitle}>Join to find peer tutors or teach subjects you know.</p>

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
          placeholder="Enter your email"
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

        <label style={styles.label}>I want to join as:</label>
        <div style={styles.rolesRow}>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={isLearner}
              onChange={(e) => setIsLearner(e.target.checked)}
            />
            Learner (Find tutors)
          </label>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={isTutor}
              onChange={(e) => setIsTutor(e.target.checked)}
            />
            Tutor (Offer skills)
          </label>
        </div>

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

        <p style={styles.footerText}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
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
  rolesRow: { display: 'flex', gap: '1rem', marginBottom: '1.25rem' },
  checkboxLabel: { display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer' },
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

export default RegisterPage;