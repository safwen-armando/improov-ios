import LayoutWrapper from '@/views/dashboard/operator/LayoutWrapper.vue';
import DashboardNew from '@/views/dashboard/operator/pages/Dashboard.new.vue';
import UnderConstruction from '@/views/dashboard/operator/pages/construction/UnderConstruction.vue';
import PropertyOverview from '@/views/dashboard/operator/pages/construction/PropertyOverview.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.vue';
import DashboardLayoutNew from '@/views/layouts/DashboardLayout.new.vue';
import ScopeOfWork from '@/views/dashboard/components/property/scope-of-work/ScopeOfWork.vue';
import Renovations from '@/views/dashboard/Renovations.vue';
import InspectionPhase from '@/views/dashboard/operator/pages/inspection/InspectionPhase.vue';
import InspectionPhaseDays from '@/views/dashboard/operator/pages/inspection/InspectionPhaseDays.vue';
import InspectionPhaseTasks from '@/views/dashboard/operator/pages/inspection/InspectionPhaseTasks.vue';
import ScopeOfWorkDailyTask from '@/views/dashboard/components/property/scope-of-work/ScopeOfWorkDailyTask.vue';
import ScopeOfWorkImages from '@/views/dashboard/components/property/scope-of-work/ScopeOfWorkImages.vue';
import Permits from '@/views/dashboard/operator/pages/permits/Permits.vue';
import PermitStatus from '@/views/dashboard/operator/pages/permits/PermitStatus.vue';
import Renovation from '@/views/dashboard/Renovation.vue';
import Budget from '@/views/dashboard/operator/pages/construction/Budget/Budget.vue';
import ScopeOfWorkNew from '@/views/dashboard/operator/pages/construction/ScopeOfWork/ScopeOfWork.vue';
import Material from '@/views/dashboard/operator/pages/construction/Material/Material.vue';
import MaterialCategory from '@/views/dashboard/operator/pages/construction/Material/MaterialCategory.vue';
import Invoice from '@/views/dashboard/operator/pages/construction/Invoice/Invoice.vue';
import InvoiceList from '@/views/dashboard/operator/pages/construction/Invoice/InvoiceList.vue';
import InvoiceDetails from '@/views/dashboard/operator/pages/construction/Invoice/InvoiceDetails.vue';
import CreateChangeOrder from '@/views/dashboard/operator/pages/construction/ChangeOrder/CreateChangeOrder.vue';
import ChangeOrder from '@/views/dashboard/operator/pages/construction/ChangeOrder/ChangeOrder.vue';
import ChangeOrderList from '@/views/dashboard/operator/pages/construction/ChangeOrder/ChangeOrderList.vue';
import ChangeOrderDetails from '@/views/dashboard/operator/pages/construction/ChangeOrder/ChangeOrderDetails.vue';
import ScopeOfworkPhase from '@/views/dashboard/operator/pages/construction/ScopeOfWork/ScopeOfworkPhase.vue';
import ScopeOfWorkTrade from '@/views/dashboard/operator/pages/construction/ScopeOfWork/ScopeOfWorkTrade.vue';
import Comps from '@/views/dashboard/operator/pages/construction/Comps/Comps.vue';
import Inspection from '@/views/dashboard/operator/pages/construction/Inspection/Inspection.vue';
import PermitsNew from '@/views/dashboard/operator/pages/construction/Permits/Permits.vue';
import Dashboard from '@/views/dashboard/operator/pages/Dashboard.vue';
import ContractList from '@/views/dashboard/common/contracts/ContractList.vue';
import Contacts from '@/views/dashboard/common/contacts/Contacts.vue';
import CalendarView from '@/views/dashboard/common/calendar/CalendarView.vue';
import Profile from '@/views/dashboard/common/profile/Profile.vue';

export default {
  path: '/',
  component: LayoutWrapper,
  name: 'operator-dashboard',
  meta: {
    requiresAuth: true,
    role: 'operator'
  },
  children: [
    {
      path: '',
      name: 'dashboard-new',
      component: DashboardNew,
      meta: { layout: DashboardLayoutNew }
    },
    {
      path: 'dashboard',
      name: 'dashboard',
      component: Dashboard,
      meta: { layout: DashboardLayout }
    },
    {
      path: 'construction',
      name: 'construction',
      component: UnderConstruction,
      meta: { layout: DashboardLayoutNew, title: 'Under Construction' }
    },
    {
      path: 'construction/:id',
      name: 'construction-property',
      children: [
        {
          path: '',
          name: 'construction-property-overview',
          component: PropertyOverview,
          meta: { title: 'Overview', backButton: true }
        },
        {
          path: 'budget',
          name: 'construction-budget-breakdown',
          component: Budget,
          meta: { title: 'Budget Breakdown', backButton: true }
        },
        {
          path: 'scope-of-work',
          name: 'construction-scope-of-work',
          component: ScopeOfWorkNew,
          meta: { title: 'Scope of Work', backButton: true }
        },
        {
          path: 'scope-of-work/phase/:phase',
          name: 'construction-scope-of-work-phase',
          component: ScopeOfworkPhase,
          meta: { title: 'Scope of Work', backButton: true }
        },
        {
          path: 'scope-of-work/phase/:phase/trade/:trade',
          name: 'construction-scope-of-work-trade',
          component: ScopeOfWorkTrade,
          meta: { title: 'Scope of Work', backButton: true }
        },
        {
          path: 'material',
          name: 'construction-material',
          component: Material,
          meta: { title: 'Material', backButton: true }
        },
        {
          path: 'material/:category',
          name: 'construction-material-category',
          component: MaterialCategory,
          meta: { title: 'Material Category', backButton: true }
        },
        {
          path: 'invoice',
          name: 'construction-invoice',
          component: Invoice,
          meta: {
            title: 'Invoices',
            backButton: true
          }
        },
        {
          path: 'invoice-review',
          name: 'construction-invoice-review',
          component: InvoiceList,
          meta: {
            title: 'Invoices to review',
            backButton: true
          }
        },
        {
          path: 'invoice/:invoiceId',
          name: 'construction-invoice-details',
          component: InvoiceDetails,
          meta: {
            title: 'Invoice Details',
            backButton: true
          }
        },
        {
          path: 'trade/:trade/invoices',
          name: 'construction-trade-invoices',
          component: InvoiceList,
          meta: {
            title: 'Invoices',
            backButton: true
          }
        },
        {
          path: 'change-order',
          name: 'construction-change-order',
          component: ChangeOrder,
          meta: {
            title: 'Change Orders',
            backButton: true
          }
        },
        {
          path: 'change-order/create',
          name: 'construction-change-order-create',
          component: CreateChangeOrder,
          meta: {
            title: 'Create Change Order',
            backButton: true
          }
        },
        {
          path: 'change-order/:changeOrderId',
          name: 'construction-change-order-details',
          component: ChangeOrderDetails,
          meta: {
            title: 'Change Order Details',
            backButton: true
          }
        },
        {
          path: 'trade/:trade/change-orders',
          name: 'construction-change-orders',
          component: ChangeOrderList,
          meta: {
            title: 'Change Orders',
            backButton: true
          }
        },
        {
          path: 'calendar',
          name: 'construction-calendar',
          component: CalendarView,
          meta: {
            title: 'Calendar',
            backButton: true
          }
        },
        {
          path: 'comps',
          name: 'construction-comps',
          component: Comps,
          meta: { title: 'Comparables', backButton: true }
        },
        {
          path: 'inspection',
          name: 'construction-inspection',
          component: Inspection,
          meta: { title: 'Inspections', backButton: true }
        },
        {
          path: 'permits',
          name: 'construction-permits',
          component: PermitsNew,
          meta: { title: 'Permits', backButton: true }
        },
        {
          path: 'contacts',
          name: 'construction-contacts',
          component: Contacts,
          meta: { title: 'Contacts', backButton: true }
        },
        {
          path: 'contracts',
          name: 'construction-contracts',
          component: ContractList,
          meta: { title: 'Contracts', backButton: true }
        }
      ],
      meta: { layout: DashboardLayoutNew }
    },
    {
      path: 'profile',
      name: 'profile',
      component: Profile,
      meta: { layout: DashboardLayoutNew, title: 'Profile', backButton: true }
    },
    {
      path: 'scope-of-work/:property_id',
      name: 'scope-of-work',
      component: ScopeOfWork
    },
    {
      path: 'scope-of-work-trade/:renovation_id/:phase',
      name: 'sow-trades',
      component: ScopeOfWorkTrade
    },
    {
      path: 'scope-of-work-daily-tasks/:property_id/:phase/:calendar_title_id',
      name: 'sow-daily-task',
      component: ScopeOfWorkDailyTask
    },
    {
      path: 'scope-of-work-images',
      name: 'sow-day-images',
      component: ScopeOfWorkImages
    },
    {
      path: 'renovations/:stage_id',
      name: 'renovations-stage',
      component: Renovations,
      meta: { layout: DashboardLayout }
    },
    {
      path: 'inspection',
      name: 'inspection',
      component: InspectionPhase
    },
    {
      path: 'inspection-phase/:renovation_id/:phase',
      name: 'inspection-phase',
      component: InspectionPhaseDays
    },
    {
      path: 'inspection-tasks/:renovation_id/:phase/:day',
      name: 'inspection-tasks',
      component: InspectionPhaseTasks
    },
    { path: 'permits', name: 'permits', component: Permits },
    { path: 'permit-status', name: 'permit-status', component: PermitStatus },
    { path: 'renovation/:id', name: 'renovation', component: Renovation }
  ]
};
