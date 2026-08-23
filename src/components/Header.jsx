import React, { useState, useEffect } from 'react';

export default function Header({ title = "🚌 Bus Route & Schedule Portal", totalRoutes = 0 }) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // Automatically update the clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // Cleanup interval on unmount
  }, []);

  return (
    <header style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '28px 16px',
      marginBottom: '24px',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)',
      boxShadow: '0 8px 25px rgba(124, 58, 237, 0.35)',
      border: '1px solid rgba(255, 255, 255, 0.15)'
    }}>
      <h1 style={{
        margin: 0,
        fontSize: '2rem',
        color: '#ffffff',
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: '1.2',
        letterSpacing: '-0.5px'
      }}>
        {title}
      </h1>

      <p style={{
        margin: 0,
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '0.95rem',
        fontWeight: '500',
        textAlign: 'center'
      }}>
        Real-time Bus Route & Schedule Monitoring
      </p>

      <div style={{
        display: 'flex',
        gap: '10px',
        marginTop: '6px'
      }}>
        <span style={{
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          color: '#ffffff',
          fontSize: '0.85rem',
          padding: '5px 16px',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.35)',
          fontWeight: '600',
          backdropFilter: 'blur(4px)'
        }}>
          ⏱️ {time}
        </span>

        <span style={{
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          color: '#ffffff',
          fontSize: '0.85rem',
          padding: '5px 16px',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.35)',
          fontWeight: '600',
          backdropFilter: 'blur(4px)'
        }}>
          {totalRoutes} {totalRoutes === 1 ? 'Active Route' : 'Active Routes'}
        </span>
      </div>
    </header>
  );
}