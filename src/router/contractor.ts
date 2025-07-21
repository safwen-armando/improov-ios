import LayoutWrapper from '@/views/dashboard/contractor/LayoutWrapper.vue';
// import Dashboard from '@/views/dashboard/contractor/pages/Dashboard.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.vue';
import Renovations from '@/views/dashboard/Renovations.vue';
import Renovation from '@/views/dashboard/Renovation.vue';
import Task from '@/views/dashboard/contractor/pages/Task.vue';
// import Invoices from '@/views/dashboard/contractor/pages/invoice/Invoices.vue';
import DashboardNew from '@/views/dashboard/contractor/pages/Dashboard.new.vue';
import DashboardLayoutNew from '@/views/layouts/DashboardLayout.new.vue';
import Sow from '@/views/dashboard/contractor/pages/sow/Sow.vue';
import UnderConstruction from '@/views/dashboard/contractor/pages/construction/UnderConstruction.vue';
import PropertyOverview from '@/views/dashboard/PropertyOverview.vue';
import ContractList from '@/views/dashboard/common/contracts/ContractList.vue';
import Contacts from '@/views/dashboard/common/contacts/Contacts.vue';
import ScopeOfWorkTrade from '@/views/dashboard/contractor/pages/sow/ScopeOfWorkTrade.vue';
import Invoice from '@/views/dashboard/contractor/pages/construction/invoice/Invoice.vue';
import CalendarView from '@/views/dashboard/common/calendar/CalendarView.vue';
import Inspection from '@/views/dashboard/contractor/pages/construction/inspection/Inspection.vue';
import Permit from '@/views/dashboard/contractor/pages/construction/permit/Permit.vue';
import Feedback from '@/views/dashboard/contractor/pages/construction/feedback/Feedback.vue';
import CreateInvoice from '@/views/dashboard/contractor/pages/construction/invoice/CreateInvoice.vue';
import Profile from '@/views/dashboard/common/profile/Profile.vue';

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
    {
      path: 'profile',
      name: 'profile',
      component: Profile,
      meta: { layout: DashboardLayoutNew, title: 'Your Profile', backButton: true }
    },
    {
      path: 'calendar',
      name: 'calendar',
      component: CalendarView,
      meta: { layout: DashboardLayoutNew, title: 'Calendar', backButton: true }
    },
    {
      path: 'renovations',
      name: 'renovations',
      component: UnderConstruction,
      meta: { layout: DashboardLayoutNew, title: 'Under Construction', backButton: true }
    },
    {
      path: 'renovations/:id',
      name: 'renovations-property',
      component: null,
      children: [
        {
          path: '',
          name: 'construction-property-overview',
          component: PropertyOverview,
          meta: { title: 'Property Overview', backButton: true }
        },
        { path: 'sow', name: 'construction-sow', component: Sow, meta: { title: 'Scope of Work', backButton: true } },
        {
          path: 'scope-of-work',
          name: 'construction-scope-of-work',
          component: ScopeOfWorkTrade,
          meta: { title: 'Scope of Work', backButton: true }
        },
        {
          path: 'calendar',
          name: 'construction-calendar',
          component: CalendarView,
          meta: { title: 'Calendar', backButton: true }
        },
        {
          path: 'invoice',
          name: 'construction-invoices',
          component: Invoice,
          meta: { title: 'Invoices', backButton: true }
        },
        {
          path: 'invoice/new',
          name: 'construction-new-invoice',
          component: CreateInvoice,
          meta: { title: 'Create Invoice', backButton: true }
        },
        {
          path: 'inspection',
          name: 'construction-inspections',
          component: Inspection,
          meta: { title: 'Inspections', backButton: true }
        },
        {
          path: 'permits',
          name: 'construction-permits',
          component: Permit,
          meta: { title: 'Permits', backButton: true }
        },
        {
          path: 'contracts',
          name: 'construction-contracts',
          component: ContractList,
          meta: { title: 'Contracts', backButton: true }
        },
        {
          path: 'contacts',
          name: 'construction-contacts',
          component: Contacts,
          meta: { title: 'Contacts', backButton: true }
        },
        {
          path: 'feedback',
          name: 'construction-feedback',
          component: Feedback,
          meta: { title: 'Feedback', backButton: true }
        }
      ],
      meta: { layout: DashboardLayoutNew }
    },
    {
      path: 'tasks/:renovation_id/:calendar_title_id',
      name: 'task',
      component: Task,
      meta: { layout: DashboardLayout }
    },
    {
      path: 'invoices',
      name: 'invoices',
      component: Invoice,
      meta: { title: 'Invoices', backButton: true, layout: DashboardLayoutNew }
    },
    // { path: 'invoices', name: 'invoices', component: Invoices },

    {
      path: 'renovations/:stage_id',
      name: 'renovations-stage',
      component: Renovations,
      meta: { layout: DashboardLayout }
    },
    { path: 'renovation/:id', name: 'renovation', component: Renovation }
  ]
};
