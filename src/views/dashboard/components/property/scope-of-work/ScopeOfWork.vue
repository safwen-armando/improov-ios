<template>
  <div>
    <Loading v-if="phases === null && scopes === null" size="md" />
    <template v-else>
      <template v-if="isOperator">
        <ProgressBar background="gray-85" text-class="text-primary-500" :percentage="10" type="step" :steps="steps" />
        <div class="grid grid-cols-1 gap-4 mt-3 py-5 sm:py-10 border-t">
          <ActionCard
            v-for="(desc, phase) in phases"
            :key="phase"
            @click="
              $router.push({
                name: 'sow-trades',
                params: { renovation_id: renovation.renovation_id, phase },
                query: { page: $route.query.page }
              })
            "
            type="green"
            :title="`Phase ${phase}`"
            :subtitle="desc"
          >
          </ActionCard>
        </div>
      </template>
      <div v-else class="flex flex-col gap-3">
        <ScopeOfWorkDailyTask :scopes="scopes as Record<string, ITaskResponse>" />
      </div>
    </template>
  </div>
</template>
<script setup lang="ts">
import ActionCard from '@/components/ActionCard.vue';
import ProgressBar from '@/components/ProgressBar.vue';
import { ref } from 'vue';
import axios from 'axios';
import type { IRenovation } from '@/models/property';
import type { ITaskResponse } from '@/models/calendar';
import { useAuthStore } from '@/stores/auth';
import Loading from '@/components/Loading.vue';
import ScopeOfWorkDailyTask from '@/views/dashboard/components/property/scope-of-work/ScopeOfWorkDailyTask.vue';

const props = defineProps<{ renovation: IRenovation }>();

const { isOperator } = useAuthStore();
const scopes = ref<Record<string, ITaskResponse> | null>(null);
const steps = ref<string[]>([]);
const phases = ref<Record<number, string> | null>(null);

// Operators sees phase, while contractors see work days. e.g
// Operator: "Phase 1"
// Contractor: "Day 1"
if (isOperator) {
  axios.get(`renovations/${props.renovation.renovation_id}/phases`).then(({ data }) => {
    phases.value = data;
    steps.value = Object.keys(data).map((phase) => `Phase ${phase}`);
  });
} else {
  axios.get(`renovations/${props.renovation.renovation_id}/get-scopes-by-day`).then(({ data }) => {
    scopes.value = data;
  });
}
</script>
