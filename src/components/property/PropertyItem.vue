<template>
  <router-link
    :to="`/construction/${property.id}`"
    class="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
  >
    <div class="relative">
      <img :src="property.image" :alt="property.address" class="w-full h-48 object-cover" />
      <div
        class="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center space-x-1"
      >
        <FontAwesomeIcon icon="fa-light fa-image" class="w-3 h-3" />
        <span class="text-xs">{{ property.photoCount }} Photos</span>
      </div>
    </div>

    <div class="p-4">
      <div class="flex items-center justify-between space-x-2 mb-3">
        <AddressView class="text-sm sm:text-xs" :address="property.address" />
        <span
          v-if="role === 'contractor'"
          class="text-sm text-green-500 bg-green-50 border border-green-500 px-2 py-1 text-xxs rounded-lg whitespace-nowrap"
        >
          In progress
        </span>
      </div>

      <div v-if="role === 'operator'" class="space-y-2 mb-4">
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Expected Budget</span>
          <span class="text-sm font-semibold text-black">${{ formatCurrency(property.expectedBudget) }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Current Budget</span>
          <span class="text-sm font-semibold text-black">${{ formatCurrency(property.currentBudget) }}</span>
        </div>
      </div>

      <div v-else-if="role === 'contractor'" class="space-y-2 mb-4 text-gray-600">
        <div class="flex justify-between items-center">
          <span class="text-sm">Job Start Date</span>
          <span class="text-sm font-semibold">{{ property.startDate }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm">Job End Date</span>
          <span class="text-sm font-semibold">{{ property.endDate }}</span>
        </div>
      </div>

      <div v-if="role === 'operator'" class="flex justify-between items-center">
        <span class="text-sm text-gray-600">Scope of Work</span>
        <Button :class="phaseButtonClass(property.phase)" size="md" class="!px-3 !py-1 !text-xs !rounded-full">
          {{ property.phase }}
        </Button>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Button from '@/components/Form/Button.vue';
import AddressView from '../AddressView.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const role = computed(() => authStore.roleName);

interface Property {
  id: number;
  image: string;
  photoCount: number;
  address: string;
  expectedBudget: number;
  currentBudget: number;
  phase: string;
  startDate: string;
  endDate: string;
}

defineProps<{
  property: Property;
}>();

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function phaseButtonClass(phase: string): string {
  const phaseNumber = parseInt(phase.replace('Phase ', ''));

  if (phaseNumber === 1) {
    return '!bg-red-100 !text-red-600 !border-red-200';
  } else if (phaseNumber === 2) {
    return '!bg-orange-100 !text-orange-600 !border-orange-200';
  } else {
    return '!bg-blue-100 !text-blue-600 !border-blue-200';
  }
}
</script>
