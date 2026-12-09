import { createContext, useContext, useEffect, useState } from 'react';
import { TOKEN_STORAGE_KEY } from '../services/api';
import authService from '../services/authService';

export const AuthContext = createContext(null);

/**
 * Provides authentication state, session restoration, login, register, and logout actions.
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));

  const clearSession = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
  };

  // Restore logged-in user profile when a stored JWT token exists on initial load
  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (!storedToken) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const profile = await authService.getProfile();
        if (isMounted) {
          setToken(storedToken);
          setUser(profile);
        }
      } catch {
        if (isMounted) {
          clearSession();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    const handleUnauthorized = () => {
      clearSession();
      setLoading(false);
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      isMounted = false;
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, []);

  const login = async (credentials) => {
    const authData = await authService.login(credentials);
    if (!authData.token) {
      throw new Error('Authentication token was not returned by the server.');
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, authData.token);
    setToken(authData.token);

    if (authData.user) {
      setUser(authData.user);
      return authData.user;
    }

    const profile = await authService.getProfile();
    setUser(profile);
    return profile;
  };

  const register = async (userData) => {
    return authService.register(userData);
  };

  const logout = () => {
    clearSession();
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
