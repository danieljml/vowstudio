import React, { createContext, useContext, useState, useCallback } from 'react';
import { authService } from '../services/authService';
import type { AuthResult, User } from '../types/user';

interface AuthContextValue {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => AuthResult;
  register: (name: string, email: string, password: string) => AuthResult;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => authService.getSession());

  const login = useCallback((email: string, password: string) => {
    const result = authService.login(email, password);
    if (result.ok && result.user) setUser(result.user);
    return result;
  }, []);

  const register = useCallback((name: string, email: string, password: string) => {
    const result = authService.register(name, email, password);
    if (result.ok && result.user) setUser(result.user);
    return result;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: Boolean(user), login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}