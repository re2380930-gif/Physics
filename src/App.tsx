import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { DataProvider } from '@/contexts/DataContext';
import { Navbar } from '@/components/Navbar';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { Courses } from '@/pages/Courses';
import { CourseDetail } from '@/pages/CourseDetail';
import { StudentDashboard } from '@/pages/StudentDashboard';
import { TeacherDashboard } from '@/pages/TeacherDashboard';
import { AdminDashboard } from '@/pages/AdminDashboard';
import { Learn } from '@/pages/Learn';
import './App.css';

// Simple Router Component
type Route = 'home' | 'login' | 'register' | 'courses' | 'course-detail' | 'dashboard' | 'teacher-dashboard' | 'admin-dashboard' | 'learn';

interface RouterState {
  route: Route;
  params?: Record<string, string>;
}

// Global router state
let globalRouterState: RouterState = { route: 'home' };
let listeners: (() => void)[] = [];

export function navigateTo(route: Route, params?: Record<string, string>) {
  globalRouterState = { route, params };
  listeners.forEach(listener => listener());
}

export function useRouter() {
  const [, forceUpdate] = useState({});
  
  useEffect(() => {
    const listener = () => forceUpdate({});
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);
  
  return globalRouterState;
}

// Protected Route Component
function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode; requiredRole?: 'student' | 'teacher' | 'admin' | ('student' | 'teacher' | 'admin')[] }) {
  const { hasRole, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    navigateTo('login');
    return null;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    navigateTo('dashboard');
    return null;
  }

  return <>{children}</>;
}

function AppContent() {
  const { route } = useRouter();

  const renderContent = () => {
    switch (route) {
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'courses':
        return (
          <>
            <Navbar />
            <Courses />
          </>
        );
      case 'course-detail':
        return (
          <>
            <Navbar />
            <CourseDetail />
          </>
        );
      case 'dashboard':
        return (
          <ProtectedRoute>
            <Navbar />
            <StudentDashboard />
          </ProtectedRoute>
        );
      case 'teacher-dashboard':
        return (
          <ProtectedRoute requiredRole="teacher">
            <Navbar />
            <TeacherDashboard />
          </ProtectedRoute>
        );
      case 'admin-dashboard':
        return (
          <ProtectedRoute requiredRole="admin">
            <Navbar />
            <AdminDashboard />
          </ProtectedRoute>
        );
      case 'learn':
        return (
          <ProtectedRoute>
            <Learn />
          </ProtectedRoute>
        );
      case 'home':
      default:
        return (
          <>
            <Navbar />
            <Home />
          </>
        );
    }
  };

  return renderContent();
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
