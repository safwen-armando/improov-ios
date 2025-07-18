<template>
  <div class="space-y-6 pb-10">
    <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 3xl:grid-cols-5 sm:gap-6">
      <router-link
        v-for="invoice in invoices"
        :key="invoice.id"
        to="/construction/1/feedback"
        class="relative overflow-hidden rounded-lg cursor-pointer transition-transform duration-200 aspect-[3/4] group"
      >
        <img src="/invoice.png" alt="Invoice" class="absolute inset-0 w-full h-full object-cover" />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/50 group-hover:bg-opacity-70 transition-colors duration-200"
        ></div>

        <div class="absolute inset-0 flex items-center justify-center">
          <span
            :class="[
              'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium shadow-lg',
              invoice.status === 'Paid in Full' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            ]"
          >
            {{ invoice.status }}
          </span>
        </div>

        <div class="absolute inset-0 flex flex-col justify-end p-3 text-white">
          <div class="space-y-1">
            <h3 class="font-semibold text-sm sm:text-base truncate">
              {{ invoice.title }}
            </h3>
            <h5>
              {{ moneyFormat(invoice.amount) }}
            </h5>
            <p class="text-xs opacity-75">{{ invoice.date }}</p>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { moneyFormat } from '@/helpers/money';
import { ref } from 'vue';

interface Invoice {
  id: string;
  title: string;
  date: string;
  amount: number;
  status: 'Paid in Full' | 'Partial Pay';
}

const invoices = ref<Invoice[]>([
  {
    id: '1',
    title: 'Invoice 1',
    date: 'March 20, 2024',
    amount: 1250,
    status: 'Paid in Full'
  },
  {
    id: '2',
    title: 'Invoice 2',
    date: 'March 20, 2024',
    amount: 1400,
    status: 'Partial Pay'
  },
  {
    id: '3',
    title: 'Invoice 3',
    date: 'March 20, 2024',
    amount: 1200,
    status: 'Paid in Full'
  },
  {
    id: '4',
    title: 'Change Order',
    date: 'March 20, 2024',
    amount: 850,
    status: 'Paid in Full'
  },
  {
    id: '5',
    title: 'Invoice 5',
    date: 'March 21, 2024',
    amount: 2399,
    status: 'Partial Pay'
  },
  {
    id: '6',
    title: 'Invoice 6',
    date: 'March 21, 2024',
    amount: 3000,
    status: 'Paid in Full'
  }
]);
</script>
