import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; role?: UserRole; phone?: string; department?: string }) => Promise<void>;
  logout: () => void;
  demoLogin: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('metco_token'));
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('metco_token');
      if (storedToken) {
        try {
          const res = await api.getCurrentUser();
          setUser(res.user);
        } catch (e) {
          console.error('Failed to restore session:', e);
          localStorage.removeItem('metco_token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, pass: string) => {
    const res = await api.login(email, pass);
    localStorage.setItem('metco_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const register = async (data: { name: string; email: string; password: string; role?: UserRole; phone?: string; department?: string }) => {
    const res = await api.register(data);
    localStorage.setItem('metco_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const logout = () => {
    localStorage.removeItem('metco_token');
    setToken(null);
    setUser(null);
  };

  const demoLogin = async (role: UserRole) => {
    if (role === 'guest') {
      logout();
      return;
    }

    const credentials: Record<string, { e: string; p: string }> = {
      admin: { e: 'admin@metco.edu.gh', p: 'admin123' },
      lecturer: { e: 'lecturer@metco.edu.gh', p: 'lecturer123' },
      student: { e: 'student@metco.edu.gh', p: 'student123' },
    };

    const cred = credentials[role];
    if (cred) {
      await login(cred.e, cred.p);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, demoLogin }}>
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
