import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock user data for demo
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ravi Kumar',
    email: 'ravi.kumar@worksphere.com',
    phone: '9876543210',
    role: 'Employee',
    department: 'Engineering',
    joiningDate: '2022-04-10',
    managerId: '2',
    location: 'Hyderabad',
    isActive: true
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@worksphere.com',
    phone: '9876501234',
    role: 'Manager',
    department: 'Engineering',
    joiningDate: '2020-08-15',
    location: 'Hyderabad',
    isActive: true
  },
  {
    id: '3',
    name: 'Sneha Verma',
    email: 'sneha.verma@worksphere.com',
    phone: '9876598765',
    role: 'HR',
    department: 'Human Resources',
    joiningDate: '2019-11-25',
    location: 'Hyderabad',
    isActive: true
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@worksphere.com',
    phone: '9876511122',
    role: 'Admin',
    department: 'IT',
    joiningDate: '2018-02-05',
    location: 'Hyderabad',
    isActive: true
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on app load
    const storedUser = localStorage.getItem('worksphere_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Mock authentication - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password === 'demo123') {
      setUser(foundUser);
      localStorage.setItem('worksphere_user', JSON.stringify(foundUser));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('worksphere_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};