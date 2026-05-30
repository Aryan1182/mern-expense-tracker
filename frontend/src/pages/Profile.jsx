import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { profileStyles } from '../assets/dummyStyles';
import { User, Mail, Lock, Shield, CheckCircle, AlertCircle } from 'lucide-react';

const Profile = ({ user: initialUser }) => {
  // Profile Update State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

  // Password Update State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  // Load user data on mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/user/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data.success) {
          setName(response.data.user.name);
          setEmail(response.data.user.email);
        }
      } catch (err) {
        setProfileMessage({ type: 'error', text: 'Failed to load profile data.' });
      }
    };
    fetchUserData();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        'https://expense-tracker-api-y9ly.onrender.com/api/user/profile',
        { name, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        // Update local storage so the Navbar reflects changes immediately
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    } catch (err) {
      setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordMessage({ type: '', text: '' });

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
      setPasswordLoading(false);
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
      setPasswordLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        'https://expense-tracker-api-y9ly.onrender.com/api/user/password',
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setPasswordMessage({ type: 'success', text: 'Password updated successfully!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPasswordMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update password.' });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className={profileStyles.container}>
      <div className={profileStyles.mainContainer}>
        
        {/* Profile Header */}
        <div className={profileStyles.header}>
          <div className={profileStyles.avatar}>
            <span className="text-4xl text-white font-bold">
              {name ? name.charAt(0).toUpperCase() : 'U'}
            </span>
          </div>
          <h1 className={profileStyles.userName}>{name || 'Loading...'}</h1>
          <p className={profileStyles.userEmail}>{email}</p>
        </div>

        <div className={profileStyles.content}>
          <div className={profileStyles.grid}>
            
            {/* Update Profile Form */}
            <div className={profileStyles.card}>
              <h2 className={profileStyles.cardTitle}>
                <User className={profileStyles.icon} />
                Personal Information
              </h2>
              
              {profileMessage.text && (
                <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${profileMessage.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {profileMessage.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                  <span className="text-sm">{profileMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div>
                  <label className={profileStyles.label}>Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`${profileStyles.input} pl-10`}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={profileStyles.label}>Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`${profileStyles.input} pl-10`}
                      required
                    />
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={profileLoading}
                  className={`${profileStyles.buttonPrimary} w-full mt-2`}
                >
                  {profileLoading ? 'Updating...' : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Change Password Form */}
            <div className={profileStyles.card}>
              <h2 className={profileStyles.cardTitle}>
                <Shield className={profileStyles.icon} />
                Security
              </h2>

              {passwordMessage.text && (
                <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${passwordMessage.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {passwordMessage.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                  <span className="text-sm">{passwordMessage.text}</span>
                </div>
              )}

              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div>
                  <label className={profileStyles.label}>Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className={`${profileStyles.input} pl-10`}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={profileStyles.label}>New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className={`${profileStyles.input} pl-10`}
                      required
                      minLength="8"
                    />
                  </div>
                </div>
                <div>
                  <label className={profileStyles.label}>Confirm New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`${profileStyles.input} pl-10`}
                      required
                      minLength="8"
                    />
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={passwordLoading}
                  className={`${profileStyles.buttonPrimary} w-full mt-2 bg-gradient-to-r from-orange-500 to-amber-500`}
                >
                  {passwordLoading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;