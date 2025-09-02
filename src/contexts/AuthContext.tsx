import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI } from '../services/api/auth';
import { User } from '../types/user';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: any) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const savedToken = localStorage.getItem('token');
      if (savedToken) {
        try {
          const userData = await authAPI.me();
          setUser(userData);
          setToken(savedToken);
        } catch (error) {
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock user for demo
      const mockUser = {
        id: '1',
        name: email.split('@')[0],
        email: email,
        role: 'student',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
        stats: {
          coursesCompleted: 12,
          studyHours: 156,
          currentStreak: 7,
          certificates: 8
        }
      };
      setUser(mockUser);
      setToken('mock-token');
      localStorage.setItem('token', 'mock-token');
      toast.success('Welcome back!');
      return true;
    } catch (error: any) {
      toast.error('Login failed');
      return false;
    }
  };

  const signup = async (userData: any): Promise<boolean> => {
    try {
      // Mock user creation for demo
      const mockUser = {
        id: '1',
        name: userData.name,
        email: userData.email,
        role: 'student',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
        stats: {
          coursesCompleted: 0,
          studyHours: 0,
          currentStreak: 0,
          certificates: 0
        }
      };
      setUser(mockUser);
      setToken('mock-token');
      localStorage.setItem('token', 'mock-token');
      toast.success('Account created successfully! Welcome to SkillUp!');
      return true;
    } catch (error: any) {
      toast.error('Signup failed');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
  };

  const refreshToken = async () => {
    try {
      const response = await authAPI.refreshToken();
      setToken(response.token);
      localStorage.setItem('token', response.token);
    } catch (error) {
      logout();
    }
  };

  const value = {
    user,
    token,
    login,
    signup,
    logout,
    loading,
    refreshToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};