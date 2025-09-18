import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateAccount() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phoneNumber: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    companyName: 'Marry Doe',
    isAgency: true
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'radio' ? value === 'true' : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/account-settings');
  };

  return (
    <div className="page">
      <h1 className="title">Create your PopX account</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Full Name*</label>
          <input
            type="text"
            name="fullName"
            className="form-input"
            value={formData.fullName}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Phone number*</label>
          <input
            type="tel"
            name="phoneNumber"
            className="form-input"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Email address*</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Password*</label>
          <input
            type="password"
            name="password"
            className="form-input"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Company name</label>
          <input
            type="text"
            name="companyName"
            className="form-input"
            value={formData.companyName}
            onChange={handleInputChange}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Are you an Agency?*</label>
          <div className="radio-group">
            <div className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="true"
                className="radio-input"
                checked={formData.isAgency === true}
                onChange={handleInputChange}
              />
              <span>Yes</span>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="false"
                className="radio-input"
                checked={formData.isAgency === false}
                onChange={handleInputChange}
              />
              <span>No</span>
            </div>
          </div>
        </div>
        
        <button type="submit" className="btn-primary">
          Create Account
        </button>
      </form>
    </div>
  );
}

export default CreateAccount;