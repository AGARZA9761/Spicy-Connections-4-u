import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string, age: number) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    setIsLoading(false);
  };

  const signIn = async (email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      email,
      displayName: 'Demo User',
      age: 28,
      bio: 'Love adventure and good conversations!',
      flavor: 'adventurous',
      interests: ['travel', 'food', 'music'],
      photoUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    };
    setUser(mockUser);
  };

  const signUp = async (email: string, password: string, displayName: string, age: number) => {
    const newUser: User = {
      id: Date.now().toString(),
      email,
      displayName,
      age,
      bio: '',
      flavor: 'discovering',
      interests: [],
      photoUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    };
    setUser(newUser);
  };

  const signOut = async () => {
    setUser(null);
  };

  const updateProfile = async (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateProfile }}>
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
