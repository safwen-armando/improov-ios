import LayoutWrapper from '@/views/dashboard/contractor/LayoutWrapper.vue';
// import Dashboard from '@/views/dashboard/contractor/pages/Dashboard.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.vue';
import Renovations from '@/views/dashboard/Renovations.vue';
import Renovation from '@/views/dashboard/Renovation.vue';
import Task from '@/views/dashboard/contractor/pages/Task.vue';
import Invoices from '@/views/dashboard/contractor/pages/invoice/Invoices.vue';
import DashboardNew from '@/views/dashboard/contractor/pages/Dashboard.new.vue';
import DashboardLayoutNew from '@/views/layouts/DashboardLayout.new.vue';
import Sow from '@/views/dashboard/contractor/pages/sow/sow.vue';

export default {
  path: '/',
  component: LayoutWrapper,
  name: 'contractor-dashboard',
  meta: {
    requiresAuth: true,
    role: 'contractor'
  },
  children: [
    { path: '', name: 'dashboard-new', component: DashboardNew, meta: { layout: DashboardLayoutNew } },
    {path: 'construction', name: 'construction', component: null, meta: { layout: DashboardLayoutNew, title: 'Under Construction' }},
    {
      path: 'construction/:id', name: 'construction-property', component: null,
      children: [
        { path: '', name: 'construction-property-overview', component: null, meta: { title: 'Property Overview', backButton: true } },
        { path: 'scope-of-work', name: 'construction-scope-of-work', component: Sow, meta: { title: 'Scope of Work', backButton: true } },
        {path: 'calendar', name: 'construction-calendar', component: null, meta: { title: 'Calendar', backButton: true } },
        {path: 'invoices', name: 'construction-invoices', component: null, meta: { title: 'Invoices', backButton: true } },
        {path: 'inspections', name: 'construction-inspections', component: null, meta: { title: 'Inspections', backButton: true } },
        { path: 'permits', name: 'construction-permits', component: null, meta: { title: 'Permits', backButton: true } },
      ],
      meta: { layout: DashboardLayoutNew }
      
    },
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
