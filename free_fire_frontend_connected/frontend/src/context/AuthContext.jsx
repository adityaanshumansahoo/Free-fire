import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiPost, apiGet, apiPatch, getToken } from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load, if a token exists, fetch the current user from the backend
  useEffect(() => {
    const restoreSession = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { user: me } = await apiGet('/auth/me');
        setUser(me);
      } catch (err) {
        // token invalid/expired
        localStorage.removeItem('ffa_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = async (mobile, password) => {
    try {
      const { token, user: loggedInUser } = await apiPost('/auth/login', { mobile, password });
      localStorage.setItem('ffa_token', token);
      setUser(loggedInUser);
      return { success: true, user: loggedInUser };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const register = async (data) => {
    try {
      const { token, user: newUser } = await apiPost('/auth/register', data);
      localStorage.setItem('ffa_token', token);
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('ffa_token');
    setUser(null);
  };

  // Admin: suspend/edit a user. Updates local state if it's the current user.
  const updateUserStatus = async (userId, updates) => {
    const updated = await apiPatch(`/users/${userId}`, updates);
    if (user && user.id === userId) {
      setUser(updated);
    }
    return updated;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUserStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
