import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../services/api';
import { useStore } from './StoreContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const { syncFromBackend } = useStore();

  useEffect(() => {
    const stored = localStorage.getItem('vm_user');
    const token = localStorage.getItem('vm_token');
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
        syncFromBackend();
      } catch {
        localStorage.removeItem('vm_user');
        localStorage.removeItem('vm_token');
      }
    }
  }, [syncFromBackend]);

  useEffect(() => {
    const handleLogout = () => setUser(null);
    window.addEventListener('vm:logout', handleLogout);
    return () => window.removeEventListener('vm:logout', handleLogout);
  }, []);

  const register = useCallback(async (nameOrPayload, email, password) => {
    const payload =
      typeof nameOrPayload === 'object' ? nameOrPayload : { name: nameOrPayload, email, password };
    const res = await authApi.register(payload);
    const { token, user: usr } = res.data;
    localStorage.setItem('vm_token', token);
    localStorage.setItem('vm_user', JSON.stringify(usr));
    setUser(usr);
    await syncFromBackend();
    return usr;
  }, [syncFromBackend]);

  const login = useCallback(async (emailOrPayload, password) => {
    const payload =
      typeof emailOrPayload === 'object' ? emailOrPayload : { email: emailOrPayload, password };
    const res = await authApi.login(payload);
    const { token, user: usr } = res.data;
    localStorage.setItem('vm_token', token);
    localStorage.setItem('vm_user', JSON.stringify(usr));
    setUser(usr);
    await syncFromBackend();
    return usr;
  }, [syncFromBackend]);

  const logout = useCallback(() => {
    localStorage.removeItem('vm_token');
    localStorage.removeItem('vm_user');
    setUser(null);
    window.dispatchEvent(new CustomEvent('vm:logout'));
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const { data } = await authApi.updateProfile(updates);
    localStorage.setItem('vm_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  const value = { user, register, login, logout, updateProfile, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
