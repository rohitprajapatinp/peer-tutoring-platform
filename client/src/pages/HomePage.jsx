import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const highlights = [
  {
    tag: 'Matching',
    title: 'Subject-First Matching',
    text: 'Filters tutors by your exact module first, then ranks by timetable overlap and session mode.',
  },
  {
    tag: 'Account',
    title: 'Dual Role Profile',
    text: 'Teach modules you mastered and get help in tough subjects from one free student account.',
  },
  {
    tag: 'Schedule',
    title: 'Timetable Overlap',
    text: 'Automatic weekly free-hour comparison before you send any session booking request.',
  },
  {
    tag: 'Safety',
    title: 'Double-Booking Protection',
    text: 'Confirmed tutor time slots are automatically checked so two students never book the same hour.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Set Skills & Free Hours',
    text: 'Join as a learner, tutor, or both inside one account, add subjects, and set your weekly available slots.',
  },
  {
    num: '02',
    title: 'Compare Match Breakdowns',
    text: 'View ranked tutors scored transparently on Subject Fit (50%), Weekly Overlap (30%), and Mode (20%).',
  },
  {
    num: '03',
    title: 'Book & Review Safely',
    text: 'Send session requests with automatic conflict checks and leave star ratings after completed sessions.',
  },
];

const modules = [
  { name: 'Java & OOP', category: 'Programming' },
  { name: 'SQL & DBMS', category: 'Databases' },
  { name: 'React & Node', category: 'Web Dev' },
  { name: 'Data Structures', category: 'Algorithms' },
  { name: 'Python & AI', category: 'Computing' },
  { name: 'Networks', category: 'Systems' },
];

const HomePage = ({ user }) => {
  const [showFormula, setShowFormula] = useState(false);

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
        <div style={styles.gridThree}>
          <div style={styles.infoCard}>
            <h4 style={styles.cardTitle}>1. Profile &amp; Bio</h4>
            <p style={styles.cardText}>
              Edit your student bio and manage your dual Learner / Tutor roles.
            </p>
            <Link to="/profile" style={styles.profileBtn}>
              Edit Profile &rarr;
            </Link>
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
    <div>
      {/* Hero Section */}
      <section style={styles.heroBand}>
        <div style={styles.heroContainer}>
          <div style={styles.heroLeft}>
            <span style={styles.badge}>UNIVERSITY PEER SKILL-SHARING PLATFORM</span>
            <h1 style={styles.heroTitle}>
              Transparent Peer Tutoring for{' '}
              <span style={styles.heroHighlight}>University Students.</span>
            </h1>
            <p style={styles.heroSubtitle}>
              PeerTutor is a free campus platform where students get study help and teach
              subjects they know from one account - matched clearly by subject fit, free
              weekly slots, and preferred mode.
            </p>

            <div style={styles.heroButtons}>
              <Link to="/register" style={styles.primaryBtn}>
                Find a Peer Tutor &rarr;
              </Link>
              <Link to="/register" style={styles.accentBtn}>
                Become a Tutor
              </Link>
            </div>

            <p style={styles.heroNote}>
              Free Campus Accounts | Dual Learner &amp; Tutor Profile | Zero Hidden Rankings
            </p>
          </div>

          {/* Live Workspace Preview Card */}
          <div style={styles.previewCard}>
            <div style={styles.previewTopBar}>
              <span style={styles.previewUrl}>peertutor.campus / search</span>
              <span style={styles.liveTag}>Live Workspace</span>
            </div>

            <div style={styles.previewBody}>
              <div style={styles.previewSidebar}>
                <div style={styles.previewSideItem}>Dashboard</div>
                <div style={styles.previewSideActive}>Find Tutors</div>
                <div style={styles.previewSideItem}>My Profile</div>
                <div style={styles.previewSideItem}>Weekly Slots</div>
              </div>

              <div style={styles.previewMain}>
                <div style={styles.matchBox}>
                  <div style={styles.matchHeader}>
                    <div>
                      <div style={styles.matchTitle}>Top Compatible Match</div>
                      <div style={styles.matchMeta}>Java &amp; OOP | Tue 14:00-16:00 | Online</div>
                    </div>
                    <span style={styles.matchBadge}>90% Match</span>
                  </div>

                  <div style={styles.barRow}>
                    <div style={styles.barLabel}>
                      <span>Subject (50%)</span>
                      <span>100%</span>
                    </div>
                    <div style={styles.barTrack}>
                      <div style={{ ...styles.barFillBlue, width: '100%' }} />
                    </div>
                  </div>

                  <div style={styles.barRow}>
                    <div style={styles.barLabel}>
                      <span>Overlap (30%)</span>
                      <span>67%</span>
                    </div>
                    <div style={styles.barTrack}>
                      <div style={{ ...styles.barFillGreen, width: '67%' }} />
                    </div>
                  </div>

                  <div style={styles.barRow}>
                    <div style={styles.barLabel}>
                      <span>Mode (20%)</span>
                      <span>100%</span>
                    </div>
                    <div style={styles.barTrack}>
                      <div style={{ ...styles.barFillOrange, width: '100%' }} />
                    </div>
                  </div>
                </div>

                <div style={styles.fairnessBox}>
                  <div>
                    <div style={styles.fairnessTitle}>New Tutor Fairness Active</div>
                    <div style={styles.fairnessSub}>Star ratings stay on profiles, excluded from rank</div>
                  </div>
                  <span style={styles.fairnessPill}>Cold-Start Safe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={styles.pageWrap}>
        {/* 4 Highlight Cards */}
        <div style={styles.gridFour}>
          {highlights.map((item) => (
            <div key={item.title} style={styles.infoCard}>
              <span style={styles.smallTag}>{item.tag}</span>
              <h4 style={styles.cardHeading}>{item.title}</h4>
              <p style={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How PeerTutor Works */}
      <section id="how-it-works" style={styles.softBand}>
        <div style={styles.pageWrap}>
          <div style={styles.centerHeader}>
            <h2 style={styles.bandTitle}>How PeerTutor Works</h2>
            <p style={styles.bandSubtitle}>
              Structured campus matching from sign-up to verified session feedback
            </p>
          </div>

          <div style={styles.gridThree}>
            {steps.map((step) => (
              <div key={step.num} style={styles.infoCard}>
                <span style={styles.stepPill}>{step.num}</span>
                <h4 style={styles.cardHeading}>{step.title}</h4>
                <p style={styles.cardText}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular University Modules + Formula Toggle + Bottom CTA */}
      <section id="modules" style={styles.pageWrap}>
        <div style={styles.centerHeader}>
          <h2 style={styles.bandTitle}>Popular University Modules</h2>
          <p style={styles.bandSubtitle}>
            Explore subjects where fellow students regularly offer peer study support
          </p>
        </div>

        <div style={styles.moduleGrid}>
          {modules.map((mod) => (
            <Link to="/register" key={mod.name} style={styles.moduleCard}>
              <div style={styles.moduleName}>{mod.name}</div>
              <div style={styles.moduleCat}>{mod.category}</div>
              <div style={styles.moduleAction}>Find tutors &rarr;</div>
            </Link>
          ))}
        </div>

        <div style={styles.formulaBanner}>
          <div style={styles.formulaLeft}>
            <h3 style={styles.formulaTitle}>Transparent Compatibility Ranking</h3>
            <div style={styles.formulaPills}>
              <span style={styles.pillBlue}>50% Subject Fit</span>
              <span style={styles.pillGreen}>30% Weekly Overlap</span>
              <span style={styles.pillOrange}>20% Mode Fit</span>
            </div>

            {showFormula && (
              <p style={styles.formulaDetail}>
                <strong>Score = 0.5S + 0.3A + 0.2P</strong> - Subject (S) checks requested
                topics first, Availability (A) measures overlapping free hours, and Mode
                (P) checks Online, In-Person, or Flexible fit.
              </p>
            )}
          </div>

          <div style={styles.formulaActions}>
            <button
              type="button"
              onClick={() => setShowFormula(!showFormula)}
              style={styles.toggleBtn}
            >
              {showFormula ? 'Hide formula' : 'See how matching works'}
            </button>
            <Link to="/register" style={styles.primaryBtn}>
              Create Free Account &rarr;
            </Link>
          </div>
        </div>

        <div style={styles.ctaCard}>
          <h2 style={styles.bandTitle}>Ready to Find Your Study Partner?</h2>
          <p style={styles.ctaText}>
            Create a free campus account in under a minute and switch freely between Learner and Tutor roles.
          </p>
          <div style={styles.ctaButtons}>
            <Link to="/register" style={styles.primaryBtn}>
              Get Started Free &rarr;
            </Link>
            <Link to="/login" style={styles.secondaryBtn}>
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <span>
            <strong>PeerTutor</strong> | Web-Based Student Peer Tutoring &amp; Skill-Sharing Platform
          </span>
          <span>Herald College Kathmandu | BSc (Hons) Computer Science FYP</span>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  heroBand: {
    background: 'linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%)',
    borderBottom: '1px solid #e2e8f0',
    padding: '3rem 1.5rem',
  },
  heroContainer: {
    maxWidth: '1160px',
    margin: '0 auto',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '2.5rem',
  },
  heroLeft: {
    flex: '1 1 420px',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.3rem 0.75rem',
    borderRadius: '999px',
    marginBottom: '1rem',
    letterSpacing: '0.03em',
  },
  heroTitle: {
    fontSize: '2.45rem',
    lineHeight: '1.15',
    margin: '0 0 1rem',
    color: '#0f172a',
  },
  heroHighlight: {
    color: '#2563eb',
  },
  heroSubtitle: {
    fontSize: '1.02rem',
    color: '#475569',
    lineHeight: '1.6',
    margin: '0 0 1.5rem',
    maxWidth: '520px',
  },
  heroButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.85rem',
  },
  ctaButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '0.85rem',
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '0.72rem 1.35rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    display: 'inline-block',
  },
  accentBtn: {
    backgroundColor: '#ea580c',
    color: '#ffffff',
    padding: '0.72rem 1.35rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    display: 'inline-block',
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    color: '#0f172a',
    border: '1px solid #cbd5e1',
    padding: '0.72rem 1.35rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  heroNote: {
    marginTop: '1rem',
    fontSize: '0.82rem',
    color: '#64748b',
  },
  previewCard: {
    flex: '1 1 420px',
    maxWidth: '520px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    overflow: 'hidden',
  },
  previewTopBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.65rem 1rem',
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
    fontSize: '0.78rem',
  },
  previewUrl: {
    color: '#64748b',
  },
  liveTag: {
    color: '#15803d',
    fontWeight: '700',
  },
  previewBody: {
    display: 'flex',
    padding: '1rem',
    gap: '1rem',
  },
  previewSidebar: {
    width: '105px',
    borderRight: '1px solid #f1f5f9',
    paddingRight: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    fontSize: '0.78rem',
    color: '#64748b',
  },
  previewSideItem: {
    padding: '0.35rem 0.5rem',
    borderRadius: '6px',
  },
  previewSideActive: {
    padding: '0.35rem 0.5rem',
    borderRadius: '6px',
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontWeight: '600',
  },
  previewMain: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  matchBox: {
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '0.85rem',
  },
  matchHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '0.5rem',
    marginBottom: '0.75rem',
  },
  matchTitle: {
    fontWeight: '700',
    fontSize: '0.88rem',
    color: '#0f172a',
  },
  matchMeta: {
    fontSize: '0.72rem',
    color: '#64748b',
    marginTop: '0.15rem',
  },
  matchBadge: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.2rem 0.5rem',
    borderRadius: '6px',
    whiteSpace: 'nowrap',
  },
  barRow: {
    marginBottom: '0.45rem',
  },
  barLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.72rem',
    color: '#475569',
    marginBottom: '0.2rem',
  },
  barTrack: {
    height: '6px',
    backgroundColor: '#f1f5f9',
    borderRadius: '999px',
    overflow: 'hidden',
  },
  barFillBlue: { height: '100%', backgroundColor: '#2563eb', borderRadius: '999px' },
  barFillGreen: { height: '100%', backgroundColor: '#16a34a', borderRadius: '999px' },
  barFillOrange: { height: '100%', backgroundColor: '#ea580c', borderRadius: '999px' },
  fairnessBox: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '0.7rem 0.85rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.5rem',
  },
  fairnessTitle: {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  fairnessSub: {
    fontSize: '0.7rem',
    color: '#64748b',
  },
  fairnessPill: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    fontSize: '0.68rem',
    fontWeight: '700',
    padding: '0.2rem 0.5rem',
    borderRadius: '6px',
    whiteSpace: 'nowrap',
  },
  pageWrap: {
    maxWidth: '1160px',
    margin: '0 auto',
    padding: '2.5rem 1.5rem',
  },
  softBand: {
    backgroundColor: '#f1f5f9',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
  },
  centerHeader: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  bandTitle: {
    margin: '0 0 0.5rem',
    fontSize: '1.65rem',
    color: '#0f172a',
  },
  bandSubtitle: {
    margin: 0,
    color: '#64748b',
    fontSize: '0.95rem',
  },
  gridFour: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.15rem',
  },
  gridThree: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.25rem',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '1.35rem',
  },
  smallTag: {
    display: 'inline-block',
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.2rem 0.55rem',
    borderRadius: '6px',
    marginBottom: '0.65rem',
  },
  stepPill: {
    display: 'inline-block',
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontWeight: '700',
    fontSize: '0.82rem',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
    marginBottom: '0.75rem',
  },
  cardHeading: {
    margin: '0 0 0.45rem',
    color: '#0f172a',
    fontSize: '1.02rem',
  },
  cardTitle: {
    margin: '0 0 0.5rem',
    color: '#2563eb',
  },
  cardText: {
    margin: '0 0 0.75rem',
    color: '#475569',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  },
  moduleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '0.9rem',
    marginBottom: '2rem',
  },
  moduleCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '1rem',
    textAlign: 'center',
    textDecoration: 'none',
    display: 'block',
  },
  moduleName: {
    fontWeight: '700',
    fontSize: '0.92rem',
    color: '#0f172a',
    marginBottom: '0.2rem',
  },
  moduleCat: {
    fontSize: '0.78rem',
    color: '#2563eb',
    marginBottom: '0.45rem',
  },
  moduleAction: {
    fontSize: '0.74rem',
    fontWeight: '600',
    color: '#64748b',
  },
  formulaBanner: {
    backgroundColor: '#ffffff',
    border: '1px solid #bfdbfe',
    borderRadius: '14px',
    padding: '1.5rem 1.75rem',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '2rem',
  },
  formulaLeft: {
    flex: '1 1 360px',
  },
  formulaTitle: {
    margin: '0 0 0.75rem',
    fontSize: '1.1rem',
    color: '#0f172a',
  },
  formulaPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  formulaDetail: {
    margin: '0.85rem 0 0',
    fontSize: '0.86rem',
    color: '#475569',
    lineHeight: '1.5',
  },
  formulaActions: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem',
  },
  toggleBtn: {
    backgroundColor: '#f8fafc',
    color: '#1d4ed8',
    border: '1px solid #bfdbfe',
    padding: '0.68rem 1rem',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.88rem',
    cursor: 'pointer',
  },
  pillBlue: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    fontSize: '0.78rem',
    fontWeight: '600',
    padding: '0.3rem 0.65rem',
    borderRadius: '6px',
  },
  pillGreen: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    fontSize: '0.78rem',
    fontWeight: '600',
    padding: '0.3rem 0.65rem',
    borderRadius: '6px',
  },
  pillOrange: {
    backgroundColor: '#ffedd5',
    color: '#c2410c',
    fontSize: '0.78rem',
    fontWeight: '600',
    padding: '0.3rem 0.65rem',
    borderRadius: '6px',
  },
  ctaCard: {
    backgroundColor: '#eff6ff',
    border: '1px solid #dbeafe',
    borderRadius: '16px',
    padding: '2.5rem 1.5rem',
    textAlign: 'center',
  },
  ctaText: {
    color: '#475569',
    margin: '0 auto 1.4rem',
    maxWidth: '520px',
    fontSize: '0.95rem',
  },
  footer: {
    borderTop: '1px solid #e2e8f0',
    backgroundColor: '#ffffff',
    padding: '1.25rem 1.5rem',
  },
  footerInner: {
    maxWidth: '1160px',
    margin: '0 auto',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '0.75rem',
    fontSize: '0.82rem',
    color: '#64748b',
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
    backgroundColor: '#2563eb',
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
  statusTag: {
    display: 'inline-block',
    backgroundColor: '#eff6ff',
    color: '#1d4ed8',
    fontSize: '0.78rem',
    fontWeight: '600',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
  },
  profileBtn: {
    display: 'inline-block',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontSize: '0.8rem',
    fontWeight: '600',
    padding: '0.35rem 0.75rem',
    borderRadius: '6px',
    textDecoration: 'none',
  },
};

export default HomePage;