import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../services/api.ts';
import type { AuthResponse, LoginCredentials, RegisterCredentials } from '../services/api.ts';
import { CircularProgress, Box } from '@mui/material';

interface AuthContextType {
  user: AuthResponse['user'] | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthResponse['user'] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check for existing token and validate it
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Set the token in the API instance
          authApi.setAuthToken(token);
          
          // You might want to add an endpoint to validate the token and get user data
          // For now, we'll just set a basic user object
          setUser({
            id: 'existing',
            username: 'User',
            email: 'user@example.com'
          });
        } catch (err) {
          console.error('Error validating token:', err);
          localStorage.removeItem('token');
          authApi.setAuthToken('');
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const response = await authApi.login(credentials);
      setUser(response.user);
      authApi.setAuthToken(response.token);
      localStorage.setItem('token', response.token);
      setError(null);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during login');
      throw err;
    }
  }, [navigate]);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    try {
      const response = await authApi.register(credentials);
      setUser(response.user);
      authApi.setAuthToken(response.token);
      localStorage.setItem('token', response.token);
      setError(null);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during registration');
      throw err;
    }
  }, [navigate]);

  const logout = useCallback(() => {
    setUser(null);
    authApi.setAuthToken('');
    localStorage.removeItem('token');
    navigate('/login');
  }, [navigate]);

  if (isLoading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          bgcolor: '#0D0D0D'
        }}
      >
        <CircularProgress sx={{ color: '#F2F2F2' }} />
      </Box>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        error
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext; 