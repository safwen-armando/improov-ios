<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <router-link
      :to="`/renovations/${constructionId}/invoice-review`"
      class="flex justify-between items-center space-x-3 w-full p-3 rounded-lg bg-primary-200/50 max-w-4xl"
    >
      <h1 class="text-base font-medium text-primary-500">Invoice to Review</h1>
      <div class="flex items-center space-x-3">
        <div class="bg-red-500 text-white rounded-full size-5 flex items-center justify-center text-xs font-medium">
          {{ pendingInvoicesCount }}
        </div>

        <FontAwesomeIcon
          icon="fa-solid fa-chevron-right"
          class="size-4 text-gray-400 group-hover:text-gray-600 transition-colors"
        />
      </div>
    </router-link>

    <div class="space-y-4">
      <h2 class="text-sm text-gray-500">Invoice History</h2>

      <div class="space-y-3 max-w-4xl">
        <Accordion v-for="phase in phases" :key="phase.name" :title="phase.name" variant="bordered" size="md">
          <template #content>
            <div class="space-y-2">
              <router-link
                v-for="trade in phase.trades"
                :key="trade.id"
                :to="`/renovations/${constructionId}/trade/${trade.slug}/invoices`"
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
          </template>
        </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Accordion from '@/components/Accordion.vue';

const router = useRouter();

const constructionId = computed(() => {
  return router.currentRoute.value.params.id;
});

interface Trade {
  id: string;
  name: string;
  slug: string;
  hasNewInvoices: boolean;
}

interface Phase {
  name: string;
  trades: Trade[];
}

const pendingInvoicesCount = ref(4);

const phases = ref<Phase[]>([
  {
    name: 'Phase 1',
    trades: [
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
      }
    ]
  },
  {
    name: 'Phase 2',
    trades: [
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
    ]
  }
]);
</script>
