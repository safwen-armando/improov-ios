import adminRoutes from '@/router/admin';
import contractorRoutes from '@/router/contractor';
import operatorRoutes from '@/router/operator';
import Home from '@/views/LandingPage.vue';
import Login from '@/views/authentication/Login.vue';
import Register from '@/views/authentication/Register.vue';
import ForgotPassword from '@/views/authentication/ForgotPassword.vue';
import WhiteHeaderLayout from '@/views/layouts/WhiteHeaderLayout.vue';
import HomeLayout from '@/views/layouts/HomeLayout.vue';
import type { IMetableRoute } from '@/models/route';
import Notification from '@/views/dashboard/components/Notification.vue';
import ScopeOfWorkOverview from '@/views/dashboard/components/property/ScopeOfWorkOverview.vue';
import ProfileSetup from '@/views/authentication/ProfileSetup.vue';

// replace getting started
export default [
  { path: '/', redirect: { name: 'getting-started' } }, // this route is replaced after login.
  {
    path: '/getting-started',
    name: 'getting-started',
    component: Home,
    meta: { layout: HomeLayout }
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { layout: WhiteHeaderLayout }
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
    meta: { layout: WhiteHeaderLayout }
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: ForgotPassword,
    meta: { layout: WhiteHeaderLayout }
  },
  {
    path: '/profile-setup',
    name: 'profile-setup',
    component: ProfileSetup
  },

  {
    path: '/notification',
    name: 'notification',
    component: Notification
  },
  {
    path: '/scope-of-work-overview',
    name: 'scope-of-work-overview',
    component: ScopeOfWorkOverview
  },
  adminRoutes,
  contractorRoutes,
  operatorRoutes,
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'getting-started' }
  }
] as IMetableRoute[];
