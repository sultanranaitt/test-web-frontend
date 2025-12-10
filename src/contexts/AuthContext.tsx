import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { authService } from '../services/auth';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Check for existing token and validate on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        // First check if we have valid token and user data in localStorage
        if (authService.isAuthenticated()) {
          const storedUser = authService.getUserData();
          if (storedUser) {
            console.log('Using stored user data from localStorage');
            setUser(storedUser);
            setIsLoading(false);
            return;
          }
          
          // If we have token but no user data, validate token by getting current user
          console.log('Validating token with server...');
          const currentUser = await authService.getCurrentUser();
          setUser(currentUser);
          authService.setUserData(currentUser); // Cache for next time
        }
      } catch (error) {
        console.error('Token validation failed:', error);
        
        // Don't clear token or logout on network errors
        if (error instanceof TypeError && error.message.includes('fetch')) {
          console.log('Network error - keeping existing token, will retry later');
          // Try to use stored user data if available
          const storedUser = authService.getUserData();
          if (storedUser) {
            console.log('Network error but using cached user data');
            setUser(storedUser);
          }
        } else {
          // Clear token for authentication errors (401, etc.)
          authService.removeToken();
        }
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const register = async (name: string, email: string, password: string) => {
    try {
      setAuthError(null);
      const response = await authService.registerAdmin(name, email, password);
      const user: User = {
        id: response.account.id,
        name: response.account.name,
        email: response.account.email,
        role: response.account.role,
      };
      setUser(user);
      // User data is already stored in authService.registerAdmin
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      setAuthError(errorMessage);
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setAuthError(null);
      const response = await authService.login(email, password);
      const user: User = {
        id: response.account.id,
        name: response.account.name,
        email: response.account.email,
        role: response.account.role,
      };
      setUser(user);
      // User data is already stored in authService.login
      return user; // Return user for role-based navigation
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setAuthError(errorMessage);
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setAuthError(null);
  };

  const clearAuthError = () => {
    setAuthError(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated, isLoading, authError, clearAuthError }}>
      {children}
    </AuthContext.Provider>
  );
};
