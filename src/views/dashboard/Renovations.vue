<template>
  <div class="px-2">
    <div class="text-base sm:text-2xl font-bold text-black my-4">{{ pageTitle }}</div>
    <div class="flex justify-between border-b pb-4">
      <div class="w-full">
        <Input
          size="sm"
          v-model="search"
          class="shadow-sm !py-0.5"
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
        class="rounded-xl cursor-pointer overflow-hidden bg-white relative sm:max-w-sm"
        @click="gotoRenovation(property)"
      >
        <template v-if="hasOutstandingPermit(property)">
          <div
            v-if="isContractor"
            class="absolute backdrop-blur-sm bg-white/30 inset-0 flex items-center justify-center"
          >
            <div class="text-base font-semibold text-natural-900 bg-white px-3 py-1 rounded-full">
              {{ property.permit_status === null ? 'Waiting for you to upload permit' : 'Permit is being reviewed' }}
            </div>
          </div>
          <span v-else class="flex absolute top-1 end-1 size-3">
            <span class="animate-ping absolute inline-flex size-full rounded-full bg-red-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full size-3 bg-red-500"></span>
          </span>
        </template>
        <div class="img">
          <NoImage v-if="property.images.length === 0" class="h-[204px]" />
          <img v-else :src="property.images[0]" class="w-full h-[204px]" alt="img" />
        </div>
        <div class="p-3.5">
          <div class="flex gap-2 text-base">
            <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-primary-500 mt-1" />
            <div class="text-black">{{ property.address }}</div>
          </div>
          <div
            class="rounded-full py-1 px-3 inline-block mt-2"
            :class="{
              'bg-primary-200 text-primary-800': stageId === '2' || (stageId === '1' && isContractor),
              'bg-orange-100 text-orange-500': stageId === '1' && !isContractor,
              'bg-gray-100 text-gray-600': stageId === '3'
            }"
          >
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
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';
import { formatDate } from '@/helpers/dateFormat';
import Input from '@/components/Form/Input.vue';
import type { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import NoImage from '@/views/dashboard/components/NoImage.vue';
import { useAuthStore } from '@/stores/auth';

interface IRenovationList {
  images: string[];
  address: string;
  status: string;
  renovation_id: number;
  start_date: string;
  permit_status?: string | null;
}

const properties = ref<IRenovationList[]>([]);
const route = useRoute();
const router = useRouter();
const { isContractor } = useAuthStore();
const search = ref<string>('');
const stageId = route.params.stage_id;
const filteredProperties = computed(() => {
  if (search.value.trim() === '') {
    return properties.value;
  }
  const q = search.value.toLowerCase();

  return properties.value.filter((p) => p.address.toLowerCase().includes(q));
});

const pageTitle = computed(() => {
  if (stageId === '2' || (stageId === '1' && isContractor)) {
    return `Properties under construction(${properties.value.length})`;
  } else if (stageId === '1') {
    return `Properties to Walk(${properties.value.length})`;
  } else {
    return `Set title`;
  }
});

getRenovations();

function getRenovations() {
  properties.value = [];
  // @ts-ignore
  axios.get(`renovations/stages/${stageId}`, { cache: false }).then(({ data }) => (properties.value = data));
}

function gotoRenovation(property: IRenovationList): void {
  if (hasOutstandingPermit(property) && isContractor) {
    return;
  }
  router.push({ name: 'renovation', params: { id: property.renovation_id }, query: { page: 'Overview' } });
}

function hasOutstandingPermit(property: IRenovationList): boolean {
  return isContractor
    ? property.permit_status !== undefined && property.permit_status !== 'approved'
    : property.permit_status !== null && property.permit_status !== 'approved';
}
</script>
