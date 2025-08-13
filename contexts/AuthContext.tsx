import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  setUserRole: (role: 'doctor' | 'nurse' | 'admin' | 'patient') => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Default users for different roles
  const defaultUsers: Record<string, User> = {
    doctor: {
      id: '1',
      name: 'Dr. Sarah Johnson',
      email: 'doctor@hospital.com',
      role: 'doctor',
      department: 'Cardiology',
      specialization: 'Heart Surgery',
    },
    nurse: {
      id: '2',
      name: 'Nurse Maria Garcia',
      email: 'nurse@hospital.com',
      role: 'nurse',
      department: 'Emergency',
    },
    admin: {
      id: '3',
      name: 'Admin John Smith',
      email: 'admin@hospital.com',
      role: 'admin',
    },
    patient: {
      id: '4',
      name: 'Patient Alice Brown',
      email: 'patient@hospital.com',
      role: 'patient',
    },
  };

  useEffect(() => {
    // Set default user as doctor
    setUser(defaultUsers.doctor);
    setIsLoading(false);
  }, []);

  const setUserRole = (role: 'doctor' | 'nurse' | 'admin' | 'patient') => {
    setUser(defaultUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ user, setUserRole, isLoading }}>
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