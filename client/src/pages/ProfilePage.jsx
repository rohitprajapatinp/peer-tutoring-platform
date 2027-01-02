import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const ProfilePage = ({ user, onUserUpdate }) => {
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [isLearner, setIsLearner] = useState(user?.role?.includes('learner') ?? true);
  const [isTutor, setIsTutor] = useState(user?.role?.includes('tutor') ?? false);
  const [readiness, setReadiness] = useState(40);
  const [skillsCount, setSkillsCount] = useState(0);
  const [availabilityCount, setAvailabilityCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await API.get('/profile/me');
      const data = res.data;

      setName(data.name || '');
      setBio(data.bio || '');
      setIsLearner(data.role?.includes('learner') || false);
      setIsTutor(data.role?.includes('tutor') || false);
      setReadiness(data.readiness || 40);
      setSkillsCount(data.skillsCount || 0);
      setAvailabilityCount(data.availabilityCount || 0);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const role = [];
    if (isLearner) role.push('learner');
    if (isTutor) role.push('tutor');

    if (!name.trim()) {
      return setError('Full name cannot be empty.');
    }
    if (bio.trim().length > 500) {
      return setError('Bio must be 500 characters or fewer.');
    }
    if (role.length === 0) {
      return setError('Please select at least one role (Learner or Tutor).');
    }

    try {
      setSaving(true);
      const res = await API.put('/profile/me', {
        name: name.trim(),
        bio: bio.trim(),
        role,
      });

      if (onUserUpdate) {
        onUserUpdate(res.data);
      }
      await fetchProfile();
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile changes.');
    } finally {
      setSaving(false);
    }
  };

  // Get the 1-2 uppercase initials for avatar circle
  const initials = (name || user?.name || 'ST')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div style={styles.pageWrap}>
      <div style={styles.topRow}>
        <div>
          <Link to="/" style={styles.backLink}>&larr; Back to Home</Link>
          <h1 style={styles.pageTitle}>Student Profile &amp; Preferences</h1>
        </div>
      </div>

      <div style={styles.summaryCard}>
        <div style={styles.profileLeft}>
          <div style={styles.avatar}>{initials}</div>
          <div>
            <h2 style={styles.studentName}>{name || user?.name}</h2>
            <p style={styles.studentMeta}>
              {user?.email} | Roles:{' '}
              <span style={styles.blueBold}>
                {(isLearner && isTutor)
                  ? 'Learner + Tutor'
                  : isTutor
                  ? 'Tutor'
                  : 'Learner'}
              </span>
            </p>
          </div>
        </div>

        <div style={styles.readinessBox}>
          <div style={styles.readinessLabel}>Profile Readiness</div>
          <div style={styles.readinessValue}>{readiness}% Ready</div>
          <div style={styles.progressTrack}>
            <div style={{ ...styles.progressFill, width: `${readiness}%` }} />
          </div>
        </div>
      </div>

      {loading ? (
        <div style={styles.card}>Loading your profile...</div>
      ) : (
        <div style={styles.gridTwo}>
          <form onSubmit={handleSubmit} style={styles.card}>
            <h3 style={styles.cardTitle}>Edit Profile Details</h3>
            <p style={styles.cardSub}>
              Update how other university students see your name, bio, and study roles.
            </p>

            {error && <div style={styles.error}>{error}</div>}
            {success && <div style={styles.success}>{success}</div>}

            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              style={styles.input}
            />

            <label style={styles.label}>
              Student Bio ({bio.length}/500)
            </label>
            <textarea
              rows="4"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Share your degree, modules you enjoy, or study goals..."
              style={styles.textarea}
            />

            <label style={styles.label}>Active Roles (select one or both)</label>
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
                  <div style={styles.roleSub}>Offer skills</div>
                </div>
              </label>
            </div>

            <button type="submit" disabled={saving} style={styles.saveBtn}>
              {saving ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>

          <div style={styles.sideColumn}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Profile Checklist</h3>
              <p style={styles.cardSub}>
                Complete all steps so the matching engine can pair you accurately.
              </p>

              <div style={styles.checkItem}>
                <span>Student Account &amp; Roles</span>
                <span style={styles.donePill}>Done</span>
              </div>
              <div style={styles.checkItem}>
                <span>Short Student Bio</span>
                <span style={bio.trim() ? styles.donePill : styles.pendingPill}>
                  {bio.trim() ? 'Added' : 'Optional (+20%)'}
                </span>
              </div>
              <div style={styles.checkItem}>
                <span>Skills Offered &amp; Wanted ({skillsCount})</span>
                <span style={styles.nextPill}>Next: SCRUM-16</span>
              </div>
              <div style={styles.checkItem}>
                <span>Weekly Availability Slots ({availabilityCount})</span>
                <span style={styles.nextPill}>Next: SCRUM-17</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  pageWrap: {
    maxWidth: '1080px',
    margin: '0 auto',
    padding: '2rem 1.5rem',
  },
  topRow: {
    marginBottom: '1.25rem',
  },
  backLink: {
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '0.88rem',
    fontWeight: '600',
  },
  pageTitle: {
    margin: '0.35rem 0 0',
    fontSize: '1.65rem',
    color: '#0f172a',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.25rem',
  },
  profileLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatar: {
    width: '56px',
    height: '56px',
    borderRadius: '999px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.2rem',
  },
  studentName: {
    margin: '0 0 0.2rem',
    fontSize: '1.25rem',
    color: '#0f172a',
  },
  studentMeta: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#64748b',
  },
  blueBold: {
    color: '#2563eb',
    fontWeight: '600',
  },
  readinessBox: {
    minWidth: '210px',
    textAlign: 'right',
  },
  readinessLabel: {
    fontSize: '0.78rem',
    color: '#64748b',
  },
  readinessValue: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#2563eb',
    margin: '0.15rem 0 0.45rem',
  },
  progressTrack: {
    height: '8px',
    backgroundColor: '#f1f5f9',
    borderRadius: '999px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563eb',
    borderRadius: '999px',
  },
  gridTwo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '1.5rem',
    alignItems: 'start',
  },
  sideColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  card: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    padding: '1.5rem',
  },
  cardTitle: {
    margin: '0 0 0.25rem',
    fontSize: '1.12rem',
    color: '#0f172a',
  },
  cardSub: {
    margin: '0 0 1.25rem',
    fontSize: '0.88rem',
    color: '#64748b',
  },
  error: {
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    padding: '0.65rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.88rem',
  },
  success: {
    backgroundColor: '#f0fdf4',
    color: '#15803d',
    border: '1px solid #bbf7d0',
    padding: '0.65rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.88rem',
    fontWeight: '600',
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
  textarea: {
    width: '100%',
    padding: '0.68rem 0.85rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.94rem',
    fontFamily: 'inherit',
    resize: 'vertical',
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
  roleTitle: { fontWeight: '600', fontSize: '0.88rem', color: '#0f172a' },
  roleSub: { fontSize: '0.76rem', color: '#64748b' },
  saveBtn: {
    width: '100%',
    padding: '0.78rem',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.96rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  checkItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.8rem 0.9rem',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    marginBottom: '0.65rem',
    fontSize: '0.88rem',
    color: '#0f172a',
  },
  donePill: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.2rem 0.55rem',
    borderRadius: '6px',
  },
  pendingPill: {
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.2rem 0.55rem',
    borderRadius: '6px',
  },
  nextPill: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '0.2rem 0.55rem',
    borderRadius: '6px',
  },
};

export default ProfilePage;