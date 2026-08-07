'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type UserRole = 'citizen' | 'admin';

interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

interface AuthContextType {
  role: UserRole;
  user: AuthUser;
  setRole: (role: UserRole) => void;
  toggleRole: () => void;
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
}

const CITIZEN_USER: AuthUser = {
  name: 'Rohan Sharma',
  email: 'rohan.s@smartroads.gov',
  role: 'citizen',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
};

const ADMIN_USER: AuthUser = {
  name: 'Dr. Aris Thorne',
  email: 'admin@smartroads.gov',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
};

const AuthContext = createContext<AuthContextType>({
  role: 'citizen',
  user: CITIZEN_USER,
  setRole: () => {},
  toggleRole: () => {},
  isDemoMode: true,
  setIsDemoMode: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('citizen');
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);

  useEffect(() => {
    const savedRole = localStorage.getItem('road_ai_user_role') as UserRole;
    if (savedRole === 'admin' || savedRole === 'citizen') {
      setRoleState(savedRole);
    }
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    localStorage.setItem('road_ai_user_role', newRole);
  };

  const toggleRole = () => {
    const nextRole = role === 'citizen' ? 'admin' : 'citizen';
    setRole(nextRole);
  };

  const currentUser = role === 'admin' ? ADMIN_USER : CITIZEN_USER;

  return (
    <AuthContext.Provider
      value={{
        role,
        user: currentUser,
        setRole,
        toggleRole,
        isDemoMode,
        setIsDemoMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
