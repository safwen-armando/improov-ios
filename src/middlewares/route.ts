import { useAuthStore } from '@/stores/auth';
import type { NavigationGuardNext as NextRoute, RouteLocationNormalized as Route } from 'vue-router';

const nonAuthRoutes = ['getting-started', 'login', 'register', 'forgot-password'];

export default async function register(to: Route, from: Route, next: NextRoute): Promise<void> {
  const store = useAuthStore();

  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next({ name: 'getting-started' });
  } else if (nonAuthRoutes.includes(to.name as string) && store.isAuthenticated) {
    next({ name: 'dashboard' });
  } else {
    next();
  }
}
