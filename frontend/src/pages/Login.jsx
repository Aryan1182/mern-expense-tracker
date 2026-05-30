// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { loginStyles } from '../assets/dummyStyles';
import { Mail, Lock, User as UserIcon } from 'lucide-react';

const Login = ({ setUser, setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('https://expense-tracker-api-y9ly.onrender.com/api/user/login', {
        email,
        password
      });

      if (response.data.success) {
        // Save token and user info globally
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        setUser(response.data.user);
        setToken(response.data.token);
        
        // Redirect to dashboard
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={loginStyles.pageContainer}>
      <div className={loginStyles.cardContainer}>
        <div className={loginStyles.header}>
          <div className={loginStyles.avatar}>
            <UserIcon size={40} className="text-white" />
          </div>
          <h1 className={loginStyles.headerTitle}>Welcome Back</h1>
          <p className={loginStyles.headerSubtitle}>Sign in to your Expense Tracker</p>
        </div>

        <div className={loginStyles.formContainer}>
          {error && (
            <div className={loginStyles.errorContainer}>
              <span className={loginStyles.errorText}>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className={loginStyles.label}>Email</label>
              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}><Mail size={18} /></div>
                <input 
                  type="email" 
                  className={loginStyles.input} 
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-6">
              <label className={loginStyles.label}>Password</label>
              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}><Lock size={18} /></div>
                <input 
                  type="password" 
                  className={loginStyles.passwordInput} 
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`${loginStyles.button} ${loading ? loginStyles.buttonDisabled : ''}`}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className={loginStyles.signUpContainer}>
            <span className={loginStyles.signUpText}>Don't have an account? </span>
            <Link to="/register" className={loginStyles.signUpLink}>Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;