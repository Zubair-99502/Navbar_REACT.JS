import React from 'react';

export default function Home() {
  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'Arial, sans-serif', 
      textAlign: 'center', 
      background: 'linear-gradient(135deg, #1e90ff, #00bfff, #ff69b4, #ffeb3b)',
      color: 'white', 
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h1 style={{ 
        fontSize: '48px', 
        marginBottom: '20px', 
        background: 'linear-gradient(90deg, #ffeb3b, #ff69b4, #00ff7f)',
        WebkitBackgroundClip: 'text',
        color: 'transparent'
      }}>
        Welcome to MyWebsite
      </h1>
      <p style={{ 
        fontSize: '20px', 
        maxWidth: '600px', 
        marginBottom: '30px',
        background: 'linear-gradient(to right, #ffffff, #ffe4e1)',
        WebkitBackgroundClip: 'text',
        color: 'transparent'
      }}>
        Discover our range of services and solutions crafted to meet your needs. 
        Experience a modern, professional, and VIP-level service designed just for you.
      </p>
      <button style={{
        padding: '12px 30px',
        fontSize: '18px',
        background: 'linear-gradient(to right, #ffeb3b, #ff69b4, #1e90ff)',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        transition: 'transform 0.3s, box-shadow 0.3s'
      }}
      onMouseEnter={e => {
        e.target.style.transform = 'scale(1.1)';
        e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={e => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
      }}
      >
        Explore Services
      </button>
    </div>
  );
}
