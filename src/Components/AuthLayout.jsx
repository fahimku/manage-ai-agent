import React from 'react';
import authLeftBg from '../assets/auth-left-bg.jpeg';

function AuthLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0b0f19' }}>
      {/* Left image panel */}
      <div
        className="auth-left"
        style={{
          flexBasis: '50%',
          backgroundImage: `url(${authLeftBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'none',
        }}
      >
        {/* top-left logo text */}
        <div style={{ position: 'absolute', top: 18, left: 20, color: '#ffffff', fontWeight: 800, fontSize: 20 }}>
          Shop Agent
        </div>
        {/* bottom-left slogan */}
        <div style={{ position: 'absolute', left: 24, bottom: 24, color: '#ffffff', fontWeight: 700, fontSize: 18 }}>
          Experience the future of automation with Shop Agent.
        </div>
      </div>

      {/* Right form panel with subtle gradient */}
      <div
        className="auth-right"
        style={{
          flexBasis: '50%',
          maxWidth: '100%',
          marginLeft: 'auto',
          background: '#1d283a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div className="auth-card" style={{ width: 380, maxWidth: '90%', padding: 36, color: '#94a3b8' }}>
          {children}
        </div>
      </div>
      <style>{`
        @media (min-width: 900px) {
          .auth-left { display: block !important; }
          .auth-right { flex-basis: 50% !important; }
        }
        @media (max-width: 899px) {
          .auth-left { display: none !important; }
          .auth-right { flex-basis: 100% !important; }
          .auth-card { width: 92vw !important; padding: 24px !important; }
        }
      `}</style>
    </div>
  );
}

export default AuthLayout;


