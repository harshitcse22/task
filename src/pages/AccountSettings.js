import React from 'react';
import '../styles/AccountSettings.css';


function AccountSettings() {
  return (
    <div className="page">
      <div className="header-card">
        <h1 className="title">Account Settings</h1>
      </div>
      
      <div className="main-content-card">
        <div className="profile-section">
          <div className="profile-image">
            <img 
              src="/pro_pic.jpg" 
              alt="Profile"
            />
            <div className="camera-icon">📷</div>
          </div>
          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
        
        <p className="subtitle">
          Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
      
      <div className="blank-card">
      </div>
      
      <div className="footer-card">
      </div>
    </div>
  );
}

export default AccountSettings;