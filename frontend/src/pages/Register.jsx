// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { signupStyles } from '../assets/dummyStyles';
import { Mail, Lock, User as UserIcon, Type } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('https://expense-tracker-api-y9ly.onrender.com/api/user/register', {
        name,
        email,
        password
      });

      if (response.data.success) {
        // Auto-login or redirect to login page
        navigate('/login');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={signupStyles.pageContainer}>
      <div className={signupStyles.cardContainer}>
        <div className={signupStyles.header}>
          <div className={signupStyles.avatar}>
            <UserIcon size={40} className="text-white" />
          </div>
          <h1 className={signupStyles.headerTitle}>Create Account</h1>
          <p className={signupStyles.headerSubtitle}>Start tracking your expenses today</p>
        </div>

        <div className={signupStyles.formContainer}>
          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg">
              <span className={signupStyles.errorText}>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className="mb-4">
              <label className={signupStyles.label}>Full Name</label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}><Type size={18} /></div>
                <input 
                  type="text" 
                  className={signupStyles.input} 
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-4">
              <label className={signupStyles.label}>Email</label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}><Mail size={18} /></div>
                <input 
                  type="email" 
                  className={signupStyles.input} 
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-6">
              <label className={signupStyles.label}>Password (Min 8 chars)</label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}><Lock size={18} /></div>
                <input 
                  type="password" 
                  className={signupStyles.passwordInput} 
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                  minLength="8"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`${signupStyles.button} ${loading ? signupStyles.buttonDisabled : ''}`}
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <div className={signupStyles.signInContainer}>
            <span className={signupStyles.signInText}>Already have an account? </span>
            <Link to="/login" className={signupStyles.signInLink}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;