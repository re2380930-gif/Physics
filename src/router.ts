// Simple Router Implementation
import { useState, useEffect } from 'react';

export type Route = 'home' | 'login' | 'register' | 'courses' | 'course-detail' | 'dashboard' | 'teacher-dashboard' | 'admin-dashboard' | 'learn';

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
  // Update URL without reloading
  window.history.pushState({}, '', getRoutePath(route, params));
}

export function getRoutePath(route: Route, params?: Record<string, string>): string {
  switch (route) {
    case 'login': return '/login';
    case 'register': return '/register';
    case 'courses': return '/courses';
    case 'course-detail': return `/courses/${params?.id || ''}`;
    case 'dashboard': return '/dashboard';
    case 'teacher-dashboard': return '/teacher/dashboard';
    case 'admin-dashboard': return '/admin/dashboard';
    case 'learn': return `/courses/${params?.courseId || ''}/learn`;
    case 'home':
    default: return '/';
  }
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

export function useParams() {
  return globalRouterState.params || {};
}

export function subscribeToRouter(callback: () => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter(l => l !== callback);
  };
}

// Link component helper
export function createLinkProps(route: Route, params?: Record<string, string>) {
  return {
    href: getRoutePath(route, params),
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      navigateTo(route, params);
    },
  };
}
