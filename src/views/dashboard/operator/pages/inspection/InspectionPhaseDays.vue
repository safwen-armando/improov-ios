<template>
  <DashboardLayout>
    <template #append-header>
      <div class="flex flex-row items-center justify-between gap-2">
        <h5 class="font-bold text-2xl text-primary-800">Phase 1</h5>
        <div class="flex flex-row items-center justify-start gap-2">
          <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-sm font-medium" />
          <span v-if="dayPhase" class="text-sm font-medium text-base-300">{{ dayPhase.address }}</span>
        </div>
      </div>
    </template>
    <div v-if="dayPhase" class="grid grid-cols-1 gap-4 py-5">
      <ActionCard
        v-for="(info, i) in dayPhase.days"
        :key="i"
        :title="`Day ${info.day}`"
        :subtitle="fullFriendlyDate(info.date)"
        @click="
          $router.push({ name: 'inspection-tasks', params: { renovation_id: renovationId, phase, day: info.day } })
        "
      >
        <template #label>
          <span v-if="i === 3" class="rounded-lg bg-red-500 px-2 text-xs me-2">0</span>
          <span class="text-xs font-normal text-white">
            {{ info.inspected_count }} of {{ info.task_count }} Inspected
          </span>
        </template>
      </ActionCard>
    </div>
  </DashboardLayout>
</template>
<script setup lang="ts">
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import ActionCard from '@/components/ActionCard.vue';
import axios from 'axios';
import { useRoute } from 'vue-router';
import { ref } from 'vue';
import { fullFriendlyDate } from '@/helpers/dateFormat';

const route = useRoute();
const renovationId = route.params.renovation_id;
const phase = route.params.phase;
const dayPhase = ref<{
  address: string;
  days: {
    day: number;
    date: string;
    task_count: number;
    inspected_count: number;
  }[];
} | null>(null);

axios.get(`renovations/${renovationId}/inspections/${phase}`).then(({ data }) => {
  dayPhase.value = data;
});
</script>
