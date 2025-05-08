import LayoutWrapper from '@/views/dashboard/contractor/LayoutWrapper.vue';
import Dashboard from '@/views/dashboard/contractor/pages/Dashboard.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.vue';
import Renovations from '@/views/dashboard/Renovations.vue';
import Renovation from '@/views/dashboard/Renovation.vue';
import Task from '@/views/dashboard/contractor/pages/Task.vue';
import Invoices from '@/views/dashboard/contractor/pages/invoice/Invoices.vue';

export default {
  path: '/',
  component: LayoutWrapper,
  name: 'contractor-dashboard',
  meta: {
    requiresAuth: true,
    role: 'contractor'
  },
  children: [
    { path: '', name: 'dashboard', component: Dashboard, meta: { layout: DashboardLayout } },
    {
      path: 'tasks/:renovation_id/:calendar_title_id',
      name: 'task',
      component: Task,
      meta: { layout: DashboardLayout }
    },
    { path: 'invoices', name: 'invoices', component: Invoices },

    {
      path: 'renovations/:stage_id',
      name: 'renovations',
      component: Renovations,
      meta: { layout: DashboardLayout }
    },
    { path: 'renovation/:id', name: 'renovation', component: Renovation }
  ]
};
