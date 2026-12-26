import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ user }) => {
  return (
    <div style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
      {user ? (
        <>
          <h1>Welcome back, {user.name}!</h1>
          <p>Email: {user.email}</p>
          <p>Roles: {user.role?.join(', ')}</p>
        </>
      ) : (
        <>
          <h1>Find Compatible Peer Tutors</h1>
          <p>Match with fellow students by subject, weekly availability, and session mode.</p>
          <Link to="/register" style={{ color: '#0f766e', fontWeight: 'bold' }}>
            Get Started
          </Link>
        </>
      )}
    </div>
  );
};

export default HomePage;