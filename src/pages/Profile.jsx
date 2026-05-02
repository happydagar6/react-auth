import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const Profile = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user, token } = useSelector((state) => state.auth);

    // Redirect to signup if no token is found
    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    if (!user) return null; // In case user data is not available, don't render anything
  return (
    <div className='page-container'>
     <h1>Profile</h1>
      <div className="profile-details">
        <h2>Full Name : <span>{user.name}</span></h2>
        <h2>Email : <span>{user.email}</span></h2>
        <h2>Password : <span>{user.password}</span></h2>
      </div>
      <button className="btn-white" onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Profile
