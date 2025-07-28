<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <router-link
      :to="`/renovations/${constructionId}/change-order/create`"
      class="flex justify-between items-center space-x-3 w-full p-3 rounded-lg bg-primary-200/50 max-w-4xl"
    >
      <h1 class="text-base font-medium text-primary-500">Create New Change Order</h1>

      <FontAwesomeIcon
        icon="fa-solid fa-chevron-right"
        class="size-4 text-gray-400 group-hover:text-gray-600 transition-colors"
      />
    </router-link>

    <div class="space-y-4">
      <h2 class="text-sm text-gray-500">Change Order History</h2>

      <!-- Trade Categories List -->
      <div class="space-y-3 max-w-4xl">
        <Accordion v-for="phase in phases" :key="phase.name" :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">{{ phase.name }}</span>
          </template>
          <template #content>
            <div class="grid sm:grid-cols-2 gap-2">
              <router-link
                :to="`/renovations/${constructionId}/trade/${trade.slug}/change-orders`"
                v-for="trade in phase.trades"
                :key="trade.id"
                class="flex items-center gap-3 text-primary-500 underline"
              >
                <span class="text-sm font-medium">{{ trade.name }}</span>
              </router-link>

              <router-link
                :to="`/renovations/${constructionId}/trade/${trade.slug}/change-orders`"
                v-for="trade in phase.trades"
                :key="trade.id"
                class="bg-white hidden rounded-lg border hover:shadow-md hover:border-primary-300 transition-all duration-200 cursor-pointer p-4 flex items-center justify-between group"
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
          </template>
        </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Accordion from '@/components/Accordion.vue';

interface Trade {
  id: string;
  name: string;
  slug: string;
  hasNewInvoices: boolean;
}

const router = useRouter();

const constructionId = computed(() => {
  return router.currentRoute.value.params.id;
});

const phases = reactive<
  {
    name: string;
    showDetails: boolean;
    trades: Trade[];
  }[]
>([
  {
    name: 'Phase 1',
    showDetails: false,
    trades: []
  },
  {
    name: 'Phase 2',
    showDetails: false,
    trades: []
  },
  {
    name: 'Phase 3',
    showDetails: false,
    trades: []
  }
]);

[
  'Demo',
  'Framing',
  'Electrical Rough-In',
  'Plumbing Rough-In',
  'HVAC Rough-In',
  'Flatwork',
  'Roofing',
  'Fascia & Soffit'
].forEach((name, i) => setTrades(0, i, name));

[
  'Insulation',
  'Windows',
  'Siding',
  'Drywall',
  'Tile & Flooring Prep',
  'Tile Install',
  'Flooring',
  'Interior Paint',
  'Exterior Power wash',
  'Kitchen Cabinets / Vanities'
].forEach((name, i) => setTrades(1, i, name));

[
  'Countertops',
  'Electrical Finish Out',
  'Plumbing Finish Out',
  'HVAC Finish Out',
  'Trim Carpentry',
  'Landscaping',
  'Garage Doors'
].forEach((name, i) => setTrades(2, i, name));

function setTrades(index: number, tradeIndex: number, name: string) {
  phases[index].trades.push({
    id: `${index + 1}${tradeIndex}`,
    name: name,
    slug: name.toLowerCase().replace(/ /g, '-'),
    hasNewInvoices: name === 'Demolition'
  });
}
</script>
