<template>
  <div class="text-base sm:text-2xl font-bold text-black my-4">{{ title }}</div>
  <div class="flex justify-between border-b pb-4">
    <div>
      <Input
        size="sm"
        v-model="search"
        class="border shadow-sm !rounded !py-0"
        input-class="placeholder:text-[0.8rem] ps-0"
        placeholder="Search properties"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-solid fa-search" class="text-primary-500 font-bold" />
        </template>
      </Input>
    </div>
    <div class="hidden">
      <div class="flex shadow-sm border rounded bg-white py-1 px-2">
        <FontAwesomeIcon icon="fa-solid fa-bars-filter" class="text-primary-500 text-sm mt-1 me-2" />
        <span class="text-gray-500">Filter</span>
      </div>
    </div>
  </div>
  <div class="grid sm:grid-cols-2 my-8 gap-8">
    <div
      v-for="(property, i) in filteredProperties"
      :key="i"
      class="rounded-xl cursor-pointer overflow-hidden bg-white"
      @click="$router.push({ name: 'property-actions', params: { renovation_id: property.renovation_id } })"
    >
      <img :src="property.images[0]" class="w-full h-[204px]" alt="img" />
      <div class="p-3.5">
        <div class="flex gap-2 text-base">
          <FontAwesomeIcon v-if="showLocationIcon" icon="fa-light fa-location-dot" class="text-primary-500 mt-1" />
          <div class="text-black">{{ property.address }}</div>
        </div>
        <div :class="[statusClass, getStatusColor(property.status)]" class="rounded-full py-1 px-3 inline-block mt-2">
          {{ property.status }}
        </div>
        <slot name="card:footer" :property="property"></slot>
      </div>
      <div class="text-gray-500 space-y-2 text-base px-3 pb-3">
        <div class="flex justify-between items-center">
          <div>Job Start Date</div>
          <div>{{ formatDate(property.start_date) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Input from '@/components/Form/Input.vue';
import { computed, ref } from 'vue';
import { formatDate } from '@/helpers/dateFormat';

const props = withDefaults(
  defineProps<{
    title: string;
    properties: {
      images: string[];
      address: string;
      status: string;
      renovation_id: number;
      start_date: string;
    }[];
    showLocationIcon?: boolean;
    statusClass?: string | object;
    statusColors: Record<string, 'blue' | 'amber' | 'indigo' | 'green' | 'gray'>;
  }>(),
  {
    showLocationIcon: false
  }
);

const search = ref<string>('');
const statusColorMap: Record<string, string> = {
  blue: 'bg-sky-100 text-blue-500',
  amber: 'bg-amber-100 text-yellow-600',
  indigo: 'bg-indigo-100 text-indigo-600',
  green: 'bg-green-100 text-green-600',
  gray: 'bg-gray-100 text-gray-600'
};
const filteredProperties = computed(() => {
  if (search.value.trim() === '') {
    return props.properties;
  }
  const q = search.value.toLowerCase();

  return props.properties.filter((p) => p.address.toLowerCase().includes(q));
});

function getStatusColor(status: string): string {
  const color = props.statusColors[status] as string;

  return statusColorMap[color] || 'bg-gray-100 text-gray-600';
}
</script>
