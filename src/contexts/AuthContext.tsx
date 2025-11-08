import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthState, LoginCredentials, User } from '../types';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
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
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: undefined,
  });

  // Check for stored authentication on mount
  useEffect(() => {
    const checkStoredAuth = () => {
      try {
        const storedUser = localStorage.getItem('ezzy_user');
        const storedToken = localStorage.getItem('ezzy_token');
        
        if (storedUser && storedToken) {
          const user = JSON.parse(storedUser);
          setAuthState({
            user,
            isAuthenticated: true,
            loading: false,
            error: undefined,
          });
        } else {
          setAuthState(prev => ({
            ...prev,
            loading: false,
          }));
        }
      } catch (error) {
        console.error('Error checking stored auth:', error);
        setAuthState(prev => ({
          ...prev,
          loading: false,
        }));
      }
    };

    checkStoredAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({
      ...prev,
      loading: true,
      error: undefined,
    }));

    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock user data - replace with actual API response
      const mockUser: User = {
        id: '1',
        studentId: credentials.studentId,
        name: 'John Doe',
        email: 'john.doe@ezzy.edu.ng',
        faculty: 'Faculty of Agriculture',
        department: 'Animal Science',
        level: '300',
        session: '2023/2024',
        gender: 'Male',
        state: 'Katsina',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Store authentication data
      if (credentials.rememberMe) {
        localStorage.setItem('ezzy_user', JSON.stringify(mockUser));
        localStorage.setItem('ezzy_token', 'mock_token_123');
      } else {
        sessionStorage.setItem('ezzy_user', JSON.stringify(mockUser));
        sessionStorage.setItem('ezzy_token', 'mock_token_123');
      }

      setAuthState({
        user: mockUser,
        isAuthenticated: true,
        loading: false,
        error: undefined,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      throw error;
    }
  };

  const logout = () => {
    // Clear stored authentication data
    localStorage.removeItem('ezzy_user');
    localStorage.removeItem('ezzy_token');
    sessionStorage.removeItem('ezzy_user');
    sessionStorage.removeItem('ezzy_token');

    setAuthState({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: undefined,
    });
  };

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
