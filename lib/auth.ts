'use client';

import { useState, useEffect } from 'react';

// Simple auth helper for managing user email
// This can be expanded to work with your actual auth system
export const AuthHelper = {
  // Set user email (call this after login)
  setUserEmail: (email: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('userEmail', email);
      sessionStorage.setItem('userEmail', email);
    }
  },

  // Get current user email
  getUserEmail: (): string | null => {
    if (typeof window === 'undefined') return null;
    
    // Try localStorage first
    const localEmail = localStorage.getItem('userEmail');
    if (localEmail) return localEmail;
    
    // Try sessionStorage
    const sessionEmail = sessionStorage.getItem('userEmail');
    if (sessionEmail) return sessionEmail;
    
    return null;
  },

  // Clear user email (call this on logout)
  clearUserEmail: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('userEmail');
      sessionStorage.removeItem('userEmail');
    }
  },

  // Check if user is logged in
  isLoggedIn: (): boolean => {
    return AuthHelper.getUserEmail() !== null;
  },

  // Get user email or default for demo
  getUserEmailOrDemo: (): string => {
    return AuthHelper.getUserEmail() || 'demo@example.com';
  }
};

// Hook version for React components
export const useAuth = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const email = AuthHelper.getUserEmail();
    setUserEmail(email);
    setIsLoading(false);
  }, []);

  const login = (email: string) => {
    AuthHelper.setUserEmail(email);
    setUserEmail(email);
  };

  const logout = () => {
    AuthHelper.clearUserEmail();
    setUserEmail(null);
  };

  return {
    userEmail,
    isLoggedIn: userEmail !== null,
    isLoading,
    login,
    logout,
    getUserEmailOrDemo: AuthHelper.getUserEmailOrDemo
  };
};