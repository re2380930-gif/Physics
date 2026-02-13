import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

interface RegisterData {
  firstName: string;
  secondName: string;
  thirdName?: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  grade?: string;
  governorate?: string;
  parentName?: string;
  parentPhone?: string;
  role?: UserRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// بيانات وهمية للمستخدمين
const MOCK_USERS: User[] = [
  {
    id: '1',
    firstName: 'أحمد',
    secondName: 'محمد',
    lastName: 'علي',
    email: 'student@physics.edu',
    phone: '01012345678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
    role: 'student',
    grade: 'الصف الثالث الثانوي',
    governorate: 'القاهرة',
    parentName: 'محمد علي',
    parentPhone: '01087654321',
    isActive: true,
    emailVerified: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '2',
    firstName: 'دكتور',
    secondName: 'محمود',
    lastName: 'حسن',
    email: 'teacher@physics.edu',
    phone: '01112345678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mahmoud',
    role: 'teacher',
    isActive: true,
    emailVerified: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '3',
    firstName: 'المشرف',
    secondName: 'عبدالله',
    lastName: 'أحمد',
    email: 'admin@physics.edu',
    phone: '01212345678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    role: 'admin',
    isActive: true,
    emailVerified: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // التحقق من وجود جلسة محفوظة
    const savedUser = localStorage.getItem('physicsedu_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // محاكاة طلب API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = MOCK_USERS.find(u => u.email === email);
      if (!foundUser) {
        throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      }
      
      // في الواقع الفعلي، نتحقق من كلمة المرور هنا
      setUser(foundUser);
      localStorage.setItem('physicsedu_user', JSON.stringify(foundUser));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    setIsLoading(true);
    try {
      // محاكاة طلب API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        ...userData,
        role: userData.role || 'student',
        isActive: true,
        emailVerified: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setUser(newUser);
      localStorage.setItem('physicsedu_user', JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('physicsedu_user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData, updatedAt: new Date().toISOString() };
      setUser(updatedUser);
      localStorage.setItem('physicsedu_user', JSON.stringify(updatedUser));
    }
  };

  const hasRole = (role: UserRole | UserRole[]) => {
    if (!user) return false;
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
        hasRole,
      }}
    >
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
