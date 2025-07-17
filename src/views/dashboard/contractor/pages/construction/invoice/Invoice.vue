<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <router-link
      :to="`/construction/${constructionId}/feedback`"
      class="flex justify-between items-center space-x-3 w-full p-4 rounded-lg bg-primary-200/50 max-w-4xl"
    >
      <h1 class="text-base font-medium text-primary-500">Invoices to Review</h1>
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

    <InvoiceList />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import InvoiceList from './InvoiceList.vue';

const router = useRouter();

const constructionId = computed(() => {
  return router.currentRoute.value.params.id;
});

const pendingInvoicesCount = ref(4);
</script>
