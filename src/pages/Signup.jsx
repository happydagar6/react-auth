import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../store/authSlice';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  // Redirect to profile if user already has a token
  useEffect(() => {
    if (token) {
      navigate('/profile');
    }
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Mandatory field validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Error : All the fields are mandatory');
      return;
    }

    // Password matching validation
    if (formData.password !== formData.confirmPassword) {
      setError('Error : Passwords do not match');
      return;
    }

    // Generate random 16-character access token
    const generatedToken = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);

    const userObj = {
      name: formData.name,
      email: formData.email,
      password: formData.password
    };

    // Show success message
    setSuccess('Successfully Signed Up!');

    // Delay redirect slightly so the user can see the green success message
    setTimeout(() => {
      dispatch(loginSuccess({ user: userObj, token: generatedToken }));
      navigate('/profile');
    }, 1000);
  };

  return (
    <div className="page-container">
      <h1>Signup</h1>
      <form onSubmit={handleSignup} className="auth-form">
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} value={formData.name} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} value={formData.email} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} value={formData.password} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} value={formData.confirmPassword} />
        
        {/* Conditional rendering for Error and Success messages */}
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}
        
        <button type="submit" className="btn-white">Signup</button>
      </form>
    </div>
  );
};

export default Signup;