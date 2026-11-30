import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, SEOAuditResult } from '../types';
import { SAMPLE_AUDITS } from '../utils/mockAudits';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  savedAudits: SEOAuditResult[];
  saveAudit: (audit: SEOAuditResult) => void;
  deleteAudit: (id: string) => void;
  comparisonQueue: SEOAuditResult[];
  toggleComparison: (audit: SEOAuditResult) => void;
  clearComparison: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default demo logged-in user Sourabh
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('seo_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      id: 'usr_default_sourabh',
      name: 'Sourabh Rana',
      email: 'sourabh12rana@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      createdAt: '2026-01-15',
      plan: 'Pro',
      savedAuditsCount: 2,
    };
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('seo_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('seo_theme', theme);
  }, [theme]);

  // Seed with rich sample audits
  const [savedAudits, setSavedAudits] = useState<SEOAuditResult[]>(() => {
    const cached = localStorage.getItem('seo_saved_audits');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return Object.values(SAMPLE_AUDITS);
  });

  const [comparisonQueue, setComparisonQueue] = useState<SEOAuditResult[]>([]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('seo_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('seo_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('seo_saved_audits', JSON.stringify(savedAudits));
  }, [savedAudits]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const login = async (email: string, _password?: string): Promise<boolean> => {
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      createdAt: new Date().toISOString().split('T')[0],
      plan: 'Pro',
      savedAuditsCount: savedAudits.length,
    };
    setUser(newUser);
    return true;
  };

  const signup = async (name: string, email: string, _password?: string): Promise<boolean> => {
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name,
      email,
      createdAt: new Date().toISOString().split('T')[0],
      plan: 'Pro',
      savedAuditsCount: 0,
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const saveAudit = (audit: SEOAuditResult) => {
    setSavedAudits(prev => {
      const filtered = prev.filter(a => a.id !== audit.id && a.url !== audit.url);
      return [audit, ...filtered];
    });
    // Send to backend history as well
    fetch('/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audit }),
    }).catch(() => {});
  };

  const deleteAudit = (id: string) => {
    setSavedAudits(prev => prev.filter(a => a.id !== id));
    fetch(`/api/history/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const toggleComparison = (audit: SEOAuditResult) => {
    setComparisonQueue(prev => {
      const exists = prev.some(a => a.id === audit.id);
      if (exists) {
        return prev.filter(a => a.id !== audit.id);
      }
      if (prev.length >= 2) {
        return [prev[1], audit]; // keep latest 2
      }
      return [...prev, audit];
    });
  };

  const clearComparison = () => {
    setComparisonQueue([]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        theme,
        toggleTheme,
        login,
        signup,
        logout,
        savedAudits,
        saveAudit,
        deleteAudit,
        comparisonQueue,
        toggleComparison,
        clearComparison,
      }}
    >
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
