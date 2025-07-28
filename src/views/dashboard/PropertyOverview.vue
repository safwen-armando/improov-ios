<template>
  <div class="flex-1 px-3 sm:px-5 lg:px-10">
    <div class="md:bg-white rounded-lg md:shadow-lg overflow-hidden max-w-xl">
      <div class="relative">
        <img :src="property.image" :alt="property.fullAddress" class="w-full h-48 sm:h-72 lg:h-80 object-cover" />
        <div
          class="absolute bottom-2.5 right-2.5 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center space-x-1"
        >
          <FontAwesomeIcon icon="fa-light fa-image" class="w-3 h-3" />
          <span class="text-xs">{{ property.photoCount }} Photos</span>
        </div>
      </div>

      <div class="p-3 md:p-5">
        <div class="flex items-start space-x-1.5 mb-3">
          <FontAwesomeIcon icon="fa-solid fa-location-dot" class="w-3.5 h-3.5 text-primary-500 mt-0.5" />
          <span class="text-xs sm:text-sm text-gray-700">{{ property.fullAddress }}</span>
        </div>

        <div class="flex flex-wrap items-center text-xs text-gray-600 mb-4 space-x-2">
          <span
            ><span class="font-semibold text-black">{{ property.beds }}</span> Beds</span
          >
          <span class="text-gray-400">•</span>
          <span
            ><span class="font-semibold text-black">{{ property.baths }}</span> Baths</span
          >
          <span class="text-gray-400">•</span>
          <span
            ><span class="font-semibold text-black">{{ property.sqft }}</span> SqFt</span
          >
          <span class="text-gray-400">•</span>
          <span
            ><span class="font-semibold text-black">{{ property.yearBuilt }}</span> Year Built</span
          >
        </div>

        <div class="mb-5">
          <h3 class="text-sm font-semibold text-black mb-2.5">About this investment</h3>
          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Target Appraisal Value</span>
              <span class="text-xs font-medium text-black">${{ formatCurrency(property.targetAppraisalValue) }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Purchase Price</span>
              <span class="text-xs font-medium text-black">${{ formatCurrency(property.purchasePrice) }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Target Repair Budget</span>
              <span class="text-xs font-medium text-black">${{ formatCurrency(property.targetRepairBudget) }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Potential Target Operator Profit</span>
              <span class="text-xs font-medium text-black">${{ formatCurrency(property.potentialProfit) }}</span>
            </div>
          </div>
        </div>

        <div class="mt-10 space-y-5">
          <Button
            @click="toolsModalOpen = !toolsModalOpen"
            is-outline
            class="w-full py-2 border border-primary-500 rounded-lg flex items-center justify-center hover:bg-primary-200/50 transition-colors"
          >
            <span class="text-primary-500 font-medium text-xs mr-2">Tools</span>
            <FontAwesomeIcon icon="fa-solid fa-bars" class="w-3.5 h-3.5 text-primary-500" />
          </Button>

          <Button
            v-if="role === 'contractor'"
            class="w-full py-2 border border-primary-500 rounded-lg flex items-center justify-center"
            @click="router.push(`/renovations/${propertyId}/invoice`)"
          >
            Create invoice
          </Button>
        </div>
      </div>
    </div>
  </div>

  <Modal
    is-closable
    is="page"
    :show="toolsModalOpen"
    title="Tools"
    @on:close="toolsModalOpen = false"
    modal-class="mx-auto max-w-2xl"
  >
    <div class="w-full min-h-[50vh] h-auto mx-auto">
      <!-- Tools list -->
      <div class="space-y-4 py-5">
        <div v-for="(tools, category, idx) in computedToolsByCategory" :key="category">
          <h4 class="text-sm text-gray-500 mb-2 uppercase tracking-wider">{{ category }}</h4>
          <div class="space-y-1">
            <router-link
              v-for="tool in tools"
              :key="tool.id"
              :to="`/renovations/${propertyId}/${tool.route}`"
              class="flex items-center justify-between rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group p-3 shadow-sm shadow-gray-50"
            >
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-100">
                  <FontAwesomeIcon :icon="tool.icon" class="w-4 h-4 text-primary-500" />
                </div>
                <span class="text-sm font-medium text-gray-900">{{ tool.label }}</span>
              </div>
              <FontAwesomeIcon
                icon="fa-solid fa-chevron-right"
                class="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors"
              />
            </router-link>
          </div>
          <hr v-if="idx < Object.keys(computedToolsByCategory).length - 1" class="my-3 border-t border-gray-100" />
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import Button from '@/components/Form/Button.vue';
import Modal from '@/components/Modal.vue';

const authStore = useAuthStore();

const role = computed(() => authStore.roleName);

const route = useRoute();
const router = useRouter();

const propertyId = ref(route.params.id);

const toolsModalOpen = ref(false);

const computedToolsByCategory = computed(() => {
  // Filter by role as before, then group by category
  const filtered = tools.value.filter((tool) => !tool.role || tool.role === role.value);
  const grouped: Record<string, typeof filtered> = {};
  filtered.forEach((tool) => {
    if (!grouped[tool.category]) grouped[tool.category] = [];
    grouped[tool.category].push(tool);
  });
  return grouped;
});

const tools = ref([
  {
    id: 1,
    label: 'Scope of Work',
    icon: 'fa-solid fa-list-check',
    route: 'scope-of-work',
    category: 'Project oversight and planning'
  },
  {
    id: 2,
    label: 'Budget',
    icon: 'fa-solid fa-calculator',
    route: 'budget',
    role: 'operator',
    category: 'Project oversight and planning'
  },
  {
    id: 3,
    label: 'Calendar',
    icon: 'fa-solid fa-calendar',
    route: 'calendar',
    category: 'Project oversight and planning'
  },
  {
    id: 4,
    label: 'Materials',
    icon: 'fa-solid fa-hammer',
    route: 'material',
    role: 'operator',
    category: 'Materials and Financial planning'
  },
  {
    id: 5,
    label: 'Invoices',
    icon: 'fa-solid fa-receipt',
    route: 'invoice',
    category: 'Materials and Financial planning'
  },
  {
    id: 6,
    label: 'Change Orders',
    icon: 'fa-solid fa-file-edit',
    route: 'change-order',
    role: 'operator',
    category: 'Materials and Financial planning'
  },
  {
    id: 7,
    label: 'Inspections',
    icon: 'fa-solid fa-search',
    route: 'inspection',
    category: 'Legal and compliance'
  },
  {
    id: 8,
    label: 'Permits',
    icon: 'fa-solid fa-file-certificate',
    route: 'permits',
    category: 'Legal and compliance'
  },
  {
    id: 9,
    label: 'Comparables',
    icon: 'fa-solid fa-chart-line',
    route: 'comps',
    role: 'operator',
    category: 'Market Analysis'
  },
  {
    id: 10,
    label: 'Contracts',
    icon: 'fa-solid fa-file-contract',
    route: 'contracts',
    category: 'Legal and compliance'
  },
  {
    id: 11,
    label: 'Contacts',
    icon: 'fa-solid fa-address-book',
    route: 'contacts',
    category: 'Team & Contacts'
  }
]);

const property = ref({
  id: 1,
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  photoCount: 25,
  fullAddress: '364 Todds Lane, San Antonio, TX, 78213',
  beds: 3,
  baths: 3,
  sqft: 1250,
  yearBuilt: 2001,
  targetAppraisalValue: 430000.0,
  purchasePrice: 210000.0,
  targetRepairBudget: 85000.0,
  potentialProfit: 85000.0
});

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

onMounted(() => {
  const propertyId = route.params.id;
  console.log('Loading property:', propertyId);
});
</script>
