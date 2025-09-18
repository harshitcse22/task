import React from 'react';
import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="circles-container">
        <div className="circle">1</div>
        <div className="circle">2</div>
        <div className="circle">3</div>
        <div className="circle">4</div>
        <div className="circle">5</div>
      </div>
      
      <div style={{ marginTop: 'auto' }}>
        <h1 className="title">Welcome to PopX</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        
        <button 
          className="btn-primary"
          onClick={() => navigate('/create-account')}
        >
          Create Account
        </button>
        
        <button 
          className="btn-secondary"
          onClick={() => navigate('/signin')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;