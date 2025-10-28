'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, getUser, saveUser, clearUser } from '@/lib/storage';
import { useCart } from '@/context/CartContext'; // ✅ import your cart context
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { clearCart } = useCart(); // ✅ from cart context
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = getUser();
      setUser(storedUser);
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - in real app, this would call an API
    if (email && password.length >= 6) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
      };
      setUser(newUser);
      saveUser(newUser);
      return true;
    }
    return false;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // Mock registration - in real app, this would call an API
    if (email && password.length >= 6 && name) {
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        email,
        name,
      };
      setUser(newUser);
      saveUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    clearUser();
    clearCart();
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
