import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ user }) => {
  if (user) {
    return (
      <div style={styles.pageWrap}>
        <div style={styles.welcomeCard}>
          <div>
            <span style={styles.badge}>STUDENT ACCOUNT</span>
            <h1 style={styles.welcomeTitle}>Welcome back, {user.name}!</h1>
            <p style={styles.subText}>Signed in as {user.email}</p>
          </div>
          <div style={styles.roleGroup}>
            {user.role?.map((r) => (
              <span key={r} style={styles.rolePill}>
                {r}
              </span>
            ))}
          </div>
        </div>

        <h3 style={styles.sectionHeading}>Your Workspace (Next in Sprint 2)</h3>
        <div style={styles.cardGrid}>
          <div style={styles.infoCard}>
            <h4 style={styles.cardTitle}>1. Profile &amp; Bio</h4>
            <p style={styles.cardText}>
              Edit your student bio and manage your dual Learner / Tutor roles.
            </p>
            <span style={styles.statusTag}>Planned: Sprint 2</span>
          </div>

          <div style={styles.infoCard}>
            <h4 style={styles.cardTitle}>2. Skills Offered &amp; Wanted</h4>
            <p style={styles.cardText}>
              Add modules you can teach peers or topics where you need study help.
            </p>
            <span style={styles.statusTag}>Planned: Sprint 2</span>
          </div>

          <div style={styles.infoCard}>
            <h4 style={styles.cardTitle}>3. Weekly Availability</h4>
            <p style={styles.cardText}>
              Set your free weekly time slots and Online / In-Person / Flexible mode.
            </p>
            <span style={styles.statusTag}>Planned: Sprint 2</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageWrap}>
      <div style={styles.heroSection}>
        <span style={styles.badge}>UNIVERSITY PEER SKILL-SHARING PLATFORM</span>
        <h1 style={styles.heroTitle}>
          Find Compatible Peer Tutors, Clearly Explained.
        </h1>
        <p style={styles.heroSubtitle}>
          Match with fellow university students scored fairly on subject fit, weekly
          schedule overlap, and preferred session mode.
        </p>

        <div style={styles.heroButtons}>
          <Link to="/register" style={styles.primaryBtn}>Get Started</Link>
          <Link to="/login" style={styles.secondaryBtn}>Sign In</Link>
        </div>
      </div>

      <h3 style={styles.sectionHeading}>How PeerTutor Works</h3>
      <div style={styles.cardGrid}>
        <div style={styles.infoCard}>
          <h4 style={styles.cardTitle}>1. Set Skills &amp; Availability</h4>
          <p style={styles.cardText}>
            Register as a learner, tutor, or both and add your free weekly study slots.
          </p>
        </div>

        <div style={styles.infoCard}>
          <h4 style={styles.cardTitle}>2. Transparent Match Scores</h4>
          <p style={styles.cardText}>
            Compare tutors using a clear 0.5S + 0.3A + 0.2P compatibility breakdown.
          </p>
        </div>

        <div style={styles.infoCard}>
          <h4 style={styles.cardTitle}>3. Conflict-Free Booking</h4>
          <p style={styles.cardText}>
            Request sessions with backend overlap checks to prevent double-booking.
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrap: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2.5rem 1.5rem',
  },
  heroSection: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '3rem 2rem',
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#ccfbf1',
    color: '#0f766e',
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.3rem 0.75rem',
    borderRadius: '999px',
    marginBottom: '0.9rem',
  },
  heroTitle: {
    fontSize: '2.1rem',
    margin: '0 0 0.85rem',
    color: '#0f172a',
  },
  heroSubtitle: {
    maxWidth: '620px',
    margin: '0 auto 1.75rem',
    color: '#475569',
    lineHeight: '1.6',
  },
  heroButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  primaryBtn: {
    backgroundColor: '#0f766e',
    color: '#ffffff',
    padding: '0.7rem 1.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    color: '#0f172a',
    border: '1px solid #cbd5e1',
    padding: '0.7rem 1.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  welcomeCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '2rem',
    marginBottom: '2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  welcomeTitle: { margin: '0 0 0.3rem', fontSize: '1.75rem', color: '#0f172a' },
  subText: { margin: 0, color: '#64748b' },
  roleGroup: { display: 'flex', gap: '0.5rem' },
  rolePill: {
    backgroundColor: '#0f766e',
    color: '#ffffff',
    padding: '0.35rem 0.85rem',
    borderRadius: '999px',
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  sectionHeading: {
    margin: '0 0 1rem',
    color: '#0f172a',
    fontSize: '1.15rem',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.25rem',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '1.4rem',
  },
  cardTitle: { margin: '0 0 0.5rem', color: '#0f766e' },
  cardText: { margin: '0 0 0.85rem', color: '#475569', fontSize: '0.92rem', lineHeight: '1.5' },
  statusTag: {
    display: 'inline-block',
    backgroundColor: '#f1f5f9',
    color: '#475569',
    fontSize: '0.78rem',
    fontWeight: '600',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
  },
};

export default HomePage;