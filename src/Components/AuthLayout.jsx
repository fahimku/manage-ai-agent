import React from 'react';

function AuthLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0b0f19' }}>
      {/* Left image panel */}
      <div
        style={{
          flex: 1,
          backgroundImage: 'url(/assets/auth-left-bg.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      />

      {/* Right form panel with subtle gradient */}
      <div
        style={{
          flex: '0 0 520px',
          maxWidth: '100%',
          marginLeft: 'auto',
          background:
            'radial-gradient(1200px 500px at -10% 20%, rgba(76,29,149,0.10) 0%, rgba(11,15,25,0) 60%), ' +
            'radial-gradient(1000px 400px at 120% 80%, rgba(20,184,166,0.10) 0%, rgba(11,15,25,0) 60%), ' +
            'linear-gradient(180deg, #0b0f19 0%, #0b0f19 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: 360, padding: 36, background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.10)' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;


