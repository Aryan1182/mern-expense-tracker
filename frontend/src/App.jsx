import React, { useState, useEffect } from 'react';
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
// You will need to create these components next
import Login from "./pages/Login";
import Register from "./pages/Register";
import Income from "./pages/Income";
import Expense from "./pages/Expense";
import Profile from "./pages/Profile";

// Protected Route Component
const ProtectedRoute = ({ user, children }) => {
  const token = localStorage.getItem("token");
  if (!token && !user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  const clearAuth = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login setUser={setUser} setToken={setToken} />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes wrapped in Layout */}
      <Route element={
        <ProtectedRoute user={user}>
          <Layout user={user} onLogout={clearAuth} />
        </ProtectedRoute>
      }>
        <Route path="/" element={<Dashboard />} />
        <Route path="/income" element={<Income />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/profile" element={<Profile user={user} />} />
      </Route>
    </Routes>
  );
};

export default App;