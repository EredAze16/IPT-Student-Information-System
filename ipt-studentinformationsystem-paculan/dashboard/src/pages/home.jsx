import React from "react";

function Home() {
  return (
    <div className="home-center">
      <div 
        style={{ 
          backgroundColor: 'white', 
          padding: '60px', 
          borderRadius: '25px', 
          boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          textAlign: 'center',
          border: '2px solid #DBE2EF'
        }}
      >
        <h1 style={{ color: '#3F72AF', margin: '0 0 10px 0', fontSize: '3rem' }}>
          This is Home!
        </h1>
        <p style={{ color: '#666', fontSize: '1.2rem', margin: 0 }}>
          
        </p>
      </div>
    </div>
  );
}

export default Home;