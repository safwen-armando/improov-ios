import { useAuthStore } from '@/stores/auth';
import type { NavigationGuardNext as NextRoute, RouteLocationNormalized as Route } from 'vue-router';

const nonAuthRoutes = ['getting-started', 'login', 'register', 'forgot-password'];

const isTester = (email?: string) =>
  !!email && ['armando.m.realestate@gmail.com', 'operator@improov.com'].includes(email);

export default async function register(to: Route, from: Route, next: NextRoute): Promise<void> {
  const store = useAuthStore();

  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next({ name: 'getting-started' });
  } else if (nonAuthRoutes.includes(to.name as string) && store.isAuthenticated) {
    console.log(store.user?.email, isTester(store.user?.email));
    if (isTester(store.user?.email)) {
      next({ name: 'dashboard-new' });
    } else {
      next({ name: 'dashboard' });
    }
  } else if (to.name === 'dashboard-new' && !isTester(store.user?.email)) {
    next({ name: 'dashboard' });
  } else if (to.name === 'dashboard' && isTester(store.user?.email)) {
    next({ name: 'dashboard-new' });
  } else {
    next();
  }
}
