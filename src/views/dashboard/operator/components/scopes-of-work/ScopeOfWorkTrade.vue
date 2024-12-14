<template>
  <DashboardLayout>
    <template #append-nav>
      <div class="flex">
        <div v-if="activeTitle" class="px-2 py-1 rounded-full flex items-center gap-x-2" :style="activeTitle.theme">
          <div>{{ activeTitle.name }}</div>
          <span
            :style="{ background: activeTitle.theme.color, color: activeTitle.theme.background }"
            class="rounded-full text-xxs py-0.5 leading-none px-1"
          >
            PHASE: {{ phase }}
          </span>
        </div>
      </div>
    </template>
    <template #default>
      <div class="grid gap-3 mt-3 sm:mt-6 px-2">
        <Loading v-if="scopes.length === 0"></Loading>
        <template v-else-if="activeTitle !== null">
          <ScopeOfWorkDailyTask :scopes="activeTitle.tasks" />
        </template>
        <template v-else>
          <template v-for="(calendarTitle, i) in scopes" :key="calendarTitle.name">
            <TradeInterface
              :calendar-title="calendarTitle"
              :renovation-id="renovationId"
              @click="router.push({ query: route.query, hash: `#${i}` })"
              type="card"
              :name="calendarTitle.name"
              :contractor="contractors[calendarTitle.trade_id] ?? null"
              :allow-pointer-event="true"
            />
          </template>
        </template>
      </div>
    </template>
  </DashboardLayout>
</template>
<script setup lang="ts">
import TradeInterface from '@/components/TradeInterface.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { computed, ref } from 'vue';
import Loading from '@/components/Loading.vue';
import type { UserInterface } from '@/models/user';
import type { PartialCalendarTitle, ITaskResponse } from '@/models/calendar';
import ScopeOfWorkDailyTask from '@/views/dashboard/components/property/scope-of-work/ScopeOfWorkDailyTask.vue';

const route = useRoute();
const router = useRouter();
const contractors = ref<Record<string, UserInterface>>({});
const phase = parseInt(route.params.phase as string);
const renovationId = parseInt(route.params.renovation_id as string);
const scopes = ref<(PartialCalendarTitle & { tasks: Record<number, ITaskResponse> })[]>([]);
const activeTitle = computed(() => {
  const index = (route.hash || '').replace('#', '');
  if (index !== '' && scopes.value[index as unknown as number] !== undefined) {
    return scopes.value[index as unknown as number];
  }

  return null;
});

axios.get(`renovations/${renovationId}/get-scopes-by-day`).then(({ data }) => {
  scopes.value = data[phase];
});

axios.get(`renovations/${renovationId}/contractors`).then((response) => {
  contractors.value = response.data;
});
</script>
<style scoped lang="scss"></style>
