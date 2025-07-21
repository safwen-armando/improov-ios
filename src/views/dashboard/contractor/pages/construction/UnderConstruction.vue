<template>
  <div class="px-3 sm:px-5 lg:px-10">
    <div v-if="role === 'contractor'" class="w-full flex -mt-[64px] md:-mt-[84px] justify-end sticky top-[52px] z-10">
      <router-link
        to="/calendar"
        class="w-fit flex items-center space-x-2 font-semibold text-primary-600 mb-4 p-2 text-sm rounded-lg bg-primary-100/50"
      >
        <FontAwesomeIcon icon="fa-light fa-calendar-days" class="w-4 h-4" />
        <span>Calendar</span>
      </router-link>
    </div>
    <div v-if="properties.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <PropertyItem v-for="property in properties" :key="property.id" :property="property" />
    </div>

    <div v-else class="flex-1 flex flex-col items-center justify-center py-12">
      <div class="text-center space-y-3">
        <FontAwesomeIcon icon="fa-light fa-user-helmet-safety" class="w-16 h-16 text-gray-300 mx-auto" />
        <h3 class="text-lg font-medium text-gray-700">No Properties Under Construction</h3>
        <p class="text-sm text-gray-500">When properties are under construction, they will appear here.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import PropertyItem from '@/components/property/PropertyItem.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const role = computed(() => authStore.roleName);

const properties = ref([
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    photoCount: 15,
    address: '364 Todds Lane, San Antonio, TX',
    expectedBudget: 85000.0,
    currentBudget: 12500.0,
    phase: 'Phase 2',
    startDate: '2025/01/01',
    endDate: '2025/01/01'
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    photoCount: 8,
    address: '364 Todds Lane, San Antonio, TX',
    expectedBudget: 85000.0,
    currentBudget: 12500.0,
    phase: 'Phase 1',
    startDate: '2025/01/01',
    endDate: '2025/01/01'
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    photoCount: 22,
    address: '364 Todds Lane, San Antonio, TX',
    expectedBudget: 85000.0,
    currentBudget: 12500.0,
    phase: 'Phase 3',
    startDate: '2025/01/01',
    endDate: '2025/01/01'
  }
]);
</script>
