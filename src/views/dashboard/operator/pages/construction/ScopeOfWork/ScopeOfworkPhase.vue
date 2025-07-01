<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <div
      class="sticky top-24 z-10 flex justify-between items-center space-x-3 p-3 bg-secondary-200/50 -mt-5 lg:-mt-10 -mx-3 sm:-mx-5 lg:-mx-10 backdrop-blur-sm"
    >
      <h1 class="text-sm font-medium text-secondary-700">Scope of work phase 1</h1>
    </div>

    <div class="space-y-4">
      <div class="space-y-3 max-w-4xl">
        <router-link
          :to="`/construction/1/scope-of-work/phase/1/trade/${trade.slug}`"
          v-for="trade in trades"
          :key="trade.id"
          class="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-300 transition-all duration-200 cursor-pointer p-4 flex items-center justify-between group"
        >
          <div class="flex items-center space-x-3">
            <span class="text-sm font-medium text-gray-800 group-hover:text-primary-500 transition-colors">
              {{ trade.name }}
            </span>
          </div>

          <FontAwesomeIcon
            icon="fa-solid fa-chevron-right"
            class="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors"
          />
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

interface Trade {
  id: string;
  name: string;
  slug: string;
  hasNewInvoices: boolean;
}

const trades = ref<Trade[]>([
  {
    id: '1',
    name: 'Electrical',
    slug: 'electrical',
    hasNewInvoices: false
  },
  {
    id: '2',
    name: 'Demolition',
    slug: 'demolition',
    hasNewInvoices: true
  },
  {
    id: '3',
    name: 'HVAC',
    slug: 'hvac',
    hasNewInvoices: false
  },
  {
    id: '4',
    name: 'Framing',
    slug: 'framing',
    hasNewInvoices: false
  },
  {
    id: '5',
    name: 'Flooring',
    slug: 'flooring',
    hasNewInvoices: false
  }
]);
</script>
