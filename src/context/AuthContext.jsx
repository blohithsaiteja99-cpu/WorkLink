import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import authService from '../services/authService.js';
import { ROLE_HOME } from '../constants/routes.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getStoredUser());
  const [token, setToken] = useState(() => authService.getStoredToken());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isAuthenticated = !!user && !!token;
  const role = user?.role || null;

  const login = useCallback(async (email, password, details = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.login(email, password, details);
      setUser(result.user);
      setToken(result.token);
      localStorage.setItem('worklink_token', result.token);
      localStorage.setItem('worklink_user', JSON.stringify(result.user));
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (details) => {
    setLoading(true); setError(null);
    try {
      // Registration only creates and stores the account.
      // It must not create an authenticated session.
      const result = await authService.register(details);
      return result;
    } catch (err) { setError(err.message); throw err; }
    finally { setLoading(false); }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setToken(null);
    setError(null);
  }, []);

  const getHomePath = useCallback(() => {
    return role ? ROLE_HOME[role] : '/login';
  }, [role]);

  useEffect(() => {
    // Validate stored session on mount
    const storedUser = authService.getStoredUser();
    const storedToken = authService.getStoredToken();
    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    }
  }, []);

  const value = {
    user,
    role,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
    getHomePath,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
