<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 3xl:grid-cols-5 sm:gap-6">
      <div
        v-for="changeOrder in changeOrders"
        :key="changeOrder.id"
        @click="goToChangeOrderDetails(changeOrder.id)"
        class="relative overflow-hidden rounded-lg cursor-pointer transition-transform duration-200 aspect-[3/4] group"
      >
        <img src="/invoice.png" alt="Change Order" class="absolute inset-0 w-full h-full object-cover" />

        <div
          class="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-70 transition-colors duration-200"
        ></div>

        <div class="absolute inset-0 flex items-center justify-center">
          <span
            :class="[
              'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium shadow-lg',
              changeOrder.status === 'Approved'
                ? 'bg-green-500 text-white'
                : changeOrder.status === 'Pending'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-red-500 text-white'
            ]"
          >
            {{ changeOrder.status }}
          </span>
        </div>

        <div class="absolute inset-0 flex flex-col justify-end p-3 text-white">
          <div class="space-y-1">
            <h3 class="font-semibold text-sm sm:text-base truncate">{{ changeOrder.title }}</h3>
            <p class="text-xs opacity-75">{{ changeOrder.date }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

interface ChangeOrder {
  id: string;
  title: string;
  date: string;
  status: 'Approved' | 'Pending' | 'Rejected';
}

const changeOrders = ref<ChangeOrder[]>([
  {
    id: '1',
    title: 'Kitchen Cabinet Upgrade',
    date: 'March 20, 2024',
    status: 'Approved'
  },
  {
    id: '2',
    title: 'Additional Electrical Work',
    date: 'March 22, 2024',
    status: 'Pending'
  },
  {
    id: '3',
    title: 'Bathroom Tile Change',
    date: 'March 25, 2024',
    status: 'Approved'
  },
  {
    id: '4',
    title: 'HVAC System Upgrade',
    date: 'March 28, 2024',
    status: 'Rejected'
  },
  {
    id: '5',
    title: 'Flooring Material Change',
    date: 'April 2, 2024',
    status: 'Pending'
  },
  {
    id: '6',
    title: 'Roof Ventilation Addition',
    date: 'April 5, 2024',
    status: 'Approved'
  }
]);

function goToChangeOrderDetails(changeOrderId: string) {
  const propertyId = route.params.id;
  router.push(`/construction/${propertyId}/change-order/${changeOrderId}`);
}
</script>
