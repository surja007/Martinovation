import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authAPI, User } from '../lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          const { user } = await authAPI.getMe();
          setUser(user);
        } catch (error) {
          localStorage.removeItem('auth_token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const { user, token } = await authAPI.signUp(email, password, fullName);
      localStorage.setItem('auth_token', token);
      setUser(user);
      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.error || 'Sign up failed' };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { user, token } = await authAPI.signIn(email, password);
      localStorage.setItem('auth_token', token);
      setUser(user);
      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.error || 'Sign in failed' };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('auth_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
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
