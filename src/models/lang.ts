import i18next from 'i18next';

i18next.init({
  lng: 'en',
  resources: {
    en: {
      translation: {
        'hi-name': 'Hi {{ name }}!',
        'home': 'Home',
        'calendar': 'Calendar',
        'invoice': 'Invoice',
        'invoices': 'Invoices',
        'not-interested': 'Not Interested',
        // 'property': 'Property',
        // 'properties': 'Properties',
        'showing-task-for': 'Showing tasks for:',
        'active-trade': 'Active trade:',
        'renovations': 'Renovations',
        'arv': 'ARV',
        'est-repairs': 'Est. Repairs',
        'walkthrough-date': 'Walkthrough Date',
        'important-dates': 'Important dates',
        'job-start-date': 'Job Start Date',
        'job-end-date': 'Job End Date',
        'about-this-investment': 'About this investment',
        'purchase-price': 'Purchase Price',
        'project-revenue': 'Project Revenue',
        'interested': 'Interested',
        'profile': 'Profile',
        'invoice-for': "{{ trade_name }}'s tasks invoice", // e.g. Demolition's invoice
        'show-breakdown': 'Show Breakdown',
        'hide-breakdown': 'Hide Breakdown',
        'on-completion': 'On Completion',
        'submit-invoice': 'Submit invoice',
        'invoice-submit-time-warning': 'You can only submit the invoice after {{ hour }}',
        'invoiceable-breakdown': 'Invoiceable Amount Breakdown',
        'invoiceable-amount': 'Invoiceable Amount',
        // 'remaining-balance-breakdown': 'Remaining Balance Breakdown',
        // 'remaining-balance': 'Remaining Balance',
        'revenue-breakdown': 'Revenue Breakdown',
        'under-construction': 'Under Construction',
        'closed-property-desc': 'Closed properties and ready for selling',
        'invoices-desc': 'Your submitted invoices',
        'new-property-offer': 'You have a new property offer',
        'property-offer': 'Property Offer ({{ count }})',
        'error-500':
          "Sorry for the inconvenience. We're currently experiencing technical difficulties. Please try again later.",
        'retryable-error': 'An error occurred. Please try again later.',
        'picture-space': 'Take pictures of {{ space }}',
        // 'scope-of-work': 'Scope of work',
        'tasks': 'Tasks',
        'cancel': 'Continue',
        'continue': 'Continue',
        'open-map': 'Open Map',
        'picture-sent-for-review': 'Pictures sent for review',
        'show-tasks': 'Show Tasks',
        'invoice-submitted-for-review': 'Your invoice was submitted for review.',
        'renovation-offer-decline-confirm-msg':
          'Once you decline this offer, it will be removed from your dashboard permanently.',
        'renovation-offer-signed-confirm-msg': 'Contract Signed! Property added to you "Under Construction" list.',
        'room-picture-limit':
          'Upload <span class="text-red-500">{{ min }}</span> to <span class="text-red-500">{{ max }}</span> photos for <b>{{ space }}</b>'
      }
    }
  }
});

export function e(key: string, params?: Record<string, string | number>): string {
  return i18next.t(key, params);
}
