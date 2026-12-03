import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';
import { useStore } from './StoreContext';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { syncFromBackend } = useStore();

  // Load persisted user on mount
  useEffect(() => {
    const stored = localStorage.getItem('vm_user');
    const token = localStorage.getItem('vm_token');
    if (stored && token) {
      setUser(JSON.parse(stored));
      syncFromBackend();
    }
  }, [syncFromBackend]);

  const register = async (data) => {
    const res = await authApi.register(data);
    const { token, user: usr } = res.data;
    localStorage.setItem('vm_token', token);
    localStorage.setItem('vm_user', JSON.stringify(usr));
    setUser(usr);
    await syncFromBackend();
    navigate('/');
    return usr;
  };

  const login = async (data) => {
    const res = await authApi.login(data);
    const { token, user: usr } = res.data;
    localStorage.setItem('vm_token', token);
    localStorage.setItem('vm_user', JSON.stringify(usr));
    setUser(usr);
    await syncFromBackend();
    navigate('/');
    return usr;
  };

  const logout = () => {
    localStorage.removeItem('vm_token');
    localStorage.removeItem('vm_user');
    setUser(null);
    // Notify StoreContext to clear its state
    window.dispatchEvent(new CustomEvent('vm:logout'));
    navigate('/login');
  };

  const value = { user, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
