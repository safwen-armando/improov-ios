<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
    <!-- Search Bar -->
    <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between max-w-4xl">
      <div class="flex-1 max-w-md">
        <div class="relative">
          <FontAwesomeIcon
            icon="fa-solid fa-search"
            class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
          />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search contacts..."
            class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
          />
        </div>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="category in categories"
          :key="category"
          @click="selectedCategory = category"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
            selectedCategory === category ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          ]"
        >
          {{ category }}
        </button>
      </div>
    </div>

    <!-- Contacts Grid -->
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-sm text-gray-500">{{ selectedCategory }} ({{ filteredContacts.length }})</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
        <div
          v-for="contact in filteredContacts"
          :key="contact.id"
          @click="
            selectedContact = contact;
            showContactModal = true;
          "
          class="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-300 transition-all duration-200 cursor-pointer p-4 group"
        >
          <div class="flex items-start space-x-3">
            <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon :icon="contact.icon" class="w-4 h-4 text-primary-500" />
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-sm font-medium text-gray-900 group-hover:text-primary-500 transition-colors truncate">
                {{ contact.name }}
              </h3>
              <p class="text-xs text-gray-500 mb-2">{{ contact.company }}</p>
              <div class="space-y-1">
                <div class="flex items-center text-xs text-gray-600">
                  <FontAwesomeIcon icon="fa-light fa-phone" class="w-3 h-3 mr-2" />
                  {{ contact.phone }}
                </div>
                <div class="flex items-center text-xs text-gray-600">
                  <FontAwesomeIcon icon="fa-light fa-envelope" class="w-3 h-3 mr-2" />
                  {{ contact.email }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Contact Details Modal -->
  <Modal
    modal-class="max-w-full sm:max-w-lg mx-auto"
    :show="showContactModal"
    @on:close="showContactModal = false"
    title="Contact Details"
    is-closable
  >
    <div v-if="selectedContact" class="p-5 space-y-4">
      <div class="flex items-center space-x-4">
        <div class="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <FontAwesomeIcon :icon="selectedContact.icon" class="w-6 h-6 text-primary-500" />
        </div>
        <div>
          <h2 class="text-lg font-semibold text-gray-900">{{ selectedContact.name }}</h2>
          <p class="text-sm text-gray-500">{{ selectedContact.role }}</p>
          <p class="text-sm text-gray-500">{{ selectedContact.company }}</p>
        </div>
      </div>

      <div class="space-y-3">
        <div class="flex items-center justify-between py-2 border-b border-gray-100">
          <span class="text-sm text-gray-600">Phone</span>
          <a :href="`tel:${selectedContact.phone}`" class="text-sm font-medium text-primary-500 hover:underline">
            {{ selectedContact.phone }}
          </a>
        </div>
        <div class="flex items-center justify-between py-2 border-b border-gray-100">
          <span class="text-sm text-gray-600">Email</span>
          <a :href="`mailto:${selectedContact.email}`" class="text-sm font-medium text-primary-500 hover:underline">
            {{ selectedContact.email }}
          </a>
        </div>
        <div class="flex items-center justify-between py-2 border-b border-gray-100">
          <span class="text-sm text-gray-600">Category</span>
          <span class="text-sm font-medium text-gray-900">{{ selectedContact.category }}</span>
        </div>

        <div v-if="selectedContact.notes" class="py-2">
          <span class="text-sm text-gray-600 block mb-1">Notes</span>
          <p class="text-sm text-gray-900">{{ selectedContact.notes }}</p>
        </div>
      </div>

      <div class="flex gap-3 pt-4">
        <button
          class="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm"
        >
          <FontAwesomeIcon icon="fa-light fa-phone" class="w-3 h-3 mr-2" />
          Call
        </button>
        <button
          class="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
        >
          <FontAwesomeIcon icon="fa-light fa-envelope" class="w-3 h-3 mr-2" />
          Email
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Modal from '@/components/Modal.vue';

interface Contact {
  id: string;
  name: string;
  role: string;
  company: string;
  phone: string;
  email: string;
  category: string;
  icon: string;
  notes?: string;
}

const searchQuery = ref('');
const selectedCategory = ref('All');
const showContactModal = ref(false);
const selectedContact = ref<Contact | null>(null);

const categories = ['All', 'Contractors', 'Vendors', 'Inspectors', 'Utilities', 'Permits'];

const contacts = ref<Contact[]>([
  {
    id: '1',
    name: 'John Doe',
    role: 'Electrical Contractor',
    company: 'Test Electric Co.',
    phone: '(555) 123-4567',
    email: 'john.doe@example.com',
    category: 'Contractors',
    icon: 'fa-solid fa-user',
    notes: 'Preferred electrician for complex wiring projects'
  },
  {
    id: '2',
    name: 'Jane Smith',
    role: 'Plumbing Contractor',
    company: 'Example Plumbing',
    phone: '(555) 234-5678',
    email: 'jane.smith@test.com',
    category: 'Contractors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '3',
    name: 'Bob Johnson',
    role: 'Building Inspector',
    company: 'Test City Planning',
    phone: '(555) 345-6789',
    email: 'bob.johnson@example.gov',
    category: 'Inspectors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '4',
    name: 'Alice Wilson',
    role: 'HVAC Specialist',
    company: 'Demo Air Systems',
    phone: '(555) 456-7890',
    email: 'alice.wilson@test.com',
    category: 'Contractors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '5',
    name: 'Mike Demo',
    role: 'Flooring Contractor',
    company: 'Sample Floors Inc.',
    phone: '(555) 567-8901',
    email: 'mike.demo@example.com',
    category: 'Contractors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '6',
    name: 'Lisa Test',
    role: 'Permit Coordinator',
    company: 'Example Planning Dept',
    phone: '(555) 678-9012',
    email: 'lisa.test@example.gov',
    category: 'Permits',
    icon: 'fa-solid fa-user'
  },
  {
    id: '7',
    name: 'Robert Sample',
    role: 'Appliance Vendor',
    company: 'Demo Appliances',
    phone: '(555) 789-0123',
    email: 'robert.sample@test.com',
    category: 'Vendors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '8',
    name: 'Jennifer Example',
    role: 'Utility Coordinator',
    company: 'Test Gas Service',
    phone: '(555) 890-1234',
    email: 'jennifer.example@demo.com',
    category: 'Utilities',
    icon: 'fa-solid fa-user'
  },
  {
    id: '9',
    name: 'Carlos Doe',
    role: 'Roofing Contractor',
    company: 'Example Roofing',
    phone: '(555) 901-2345',
    email: 'carlos.doe@test.com',
    category: 'Contractors',
    icon: 'fa-solid fa-user'
  },
  {
    id: '10',
    name: 'Amanda Demo',
    role: 'Paint Vendor',
    company: 'Sample Paint Supply',
    phone: '(555) 012-3456',
    email: 'amanda.demo@example.com',
    category: 'Vendors',
    icon: 'fa-solid fa-user'
  }
]);

const filteredContacts = computed(() => {
  let filtered = contacts.value;

  if (selectedCategory.value !== 'All') {
    filtered = filtered.filter((contact) => contact.category === selectedCategory.value);
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (contact) =>
        contact.name.toLowerCase().includes(query) ||
        contact.company.toLowerCase().includes(query) ||
        contact.role.toLowerCase().includes(query) ||
        contact.email.toLowerCase().includes(query)
    );
  }

  return filtered;
});
</script>
