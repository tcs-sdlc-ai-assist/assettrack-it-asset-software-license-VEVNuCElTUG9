import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import api from '../services/api';

const STORAGE_KEY = 'assettrack_token';

const AuthContext = createContext(null);

/**
 * Decode the payload segment of a JWT (base64url → JSON).
 * @param {string} token - Raw JWT string.
 * @returns {object|null} Parsed payload or null on failure.
 */
function decodeTokenPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

/**
 * Check whether a JWT is expired based on its `exp` claim.
 * @param {string} token - Raw JWT string.
 * @returns {boolean} True if expired or unparseable.
 */
function isTokenExpired(token) {
  const payload = decodeTokenPayload(token);
  if (!payload || typeof payload.exp !== 'number') return true;
  // exp is in seconds; Date.now() is in milliseconds
  return Date.now() >= payload.exp * 1000;
}

/**
 * Extract user info from a JWT payload.
 * @param {string} token - Raw JWT string.
 * @returns {{ username: string, role: string } | null}
 */
function extractUser(token) {
  const payload = decodeTokenPayload(token);
  if (!payload) return null;
  return {
    username: payload.sub || payload.username || '',
    role: payload.role || '',
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, restore session from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEY);
    if (storedToken && !isTokenExpired(storedToken)) {
      setToken(storedToken);
      setUser(extractUser(storedToken));
    } else if (storedToken) {
      // Token exists but is expired — clean up
      localStorage.removeItem(STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    const response = await api.post('/api/auth/login', { username, password });
    const jwt = response.data.token;
    localStorage.setItem(STORAGE_KEY, jwt);
    setToken(jwt);
    setUser(extractUser(jwt));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = !!token && !!user;

  const value = useMemo(
    () => ({ user, token, login, logout, isAuthenticated, loading }),
    [user, token, login, logout, isAuthenticated, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Custom hook to access auth context.
 * Must be used within an AuthProvider.
 * @returns {{ user: object|null, token: string|null, login: Function, logout: Function, isAuthenticated: boolean, loading: boolean }}
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
