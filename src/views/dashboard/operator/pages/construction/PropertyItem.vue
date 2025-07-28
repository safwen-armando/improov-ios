<template>
  <router-link
    :to="`/renovations/${property.id}`"
    class="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
  >
    <!-- Property Image -->
    <div class="relative">
      <img :src="property.image" :alt="property.address" class="w-full h-48 object-cover" />
      <!-- Photo Count Overlay -->
      <div
        class="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center space-x-1"
      >
        <FontAwesomeIcon icon="fa-light fa-image" class="w-3 h-3" />
        <span class="text-xs">{{ property.photoCount }} Photos</span>
      </div>
    </div>

    <!-- Property Details -->
    <div class="p-4">
      <!-- Address -->
      <div class="flex items-start space-x-2 mb-3">
        <FontAwesomeIcon icon="fa-solid fa-location-dot" class="w-3.5 h-3.5 text-primary-500 mt-0.5" />
        <span class="text-sm text-gray-700">{{ property.address }}</span>
      </div>

      <!-- Budget Information -->
      <div class="space-y-2 mb-4">
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Target Repair Budget</span>
          <span class="text-sm font-semibold text-black">${{ formatCurrency(property.expectedBudget) }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Current Spend</span>
          <span class="text-sm font-semibold text-black">${{ formatCurrency(property.currentBudget) }}</span>
        </div>
      </div>

      <!-- Scope of Work -->
      <div class="flex justify-between items-center">
        <span class="text-sm text-gray-600">Current Phase</span>
        <Button :class="phaseButtonClass(property.phase)" size="md" class="!px-3 !py-1 !text-xs !rounded-full">
          {{ property.phase }}
        </Button>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Button from '@/components/Form/Button.vue';

interface Property {
  id: number;
  image: string;
  photoCount: number;
  address: string;
  expectedBudget: number;
  currentBudget: number;
  phase: string;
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
