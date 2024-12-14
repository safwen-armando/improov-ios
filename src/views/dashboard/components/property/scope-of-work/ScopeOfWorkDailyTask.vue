<template>
  <div v-for="(task, day) in scopes" :key="day">
    <ActionCard type="green" :label="task.label" class="day-tasks">
      <template #title>
        <div class="flex gap-x-4 items-center">
          <h3 class="text-base title sm:text-lg font-bold">{{ `Day ${day}` }}</h3>
          <div class="hidden sm:block bg-primary-500 px-2 rounded-full">{{ task.label }}</div>
        </div>
      </template>
      <template #label>
        <span class="text-xs sm:text-sm">{{ friendlyDate(task.start_date) }}</span>
      </template>
      <template #header-content>
        <div class="bg-primary-500 sm:hidden px-2 rounded-full mt-1">{{ task.label }}</div>
      </template>
      <template #content>
        <div class="rounded-b-lg p-4 border bg-white">
          <div
            v-for="(tasks, space, i) in task.scopes as SOWPreview"
            :key="i"
            class="py-2.5 first:pt-0 last:border-b-0 border-b"
          >
            <div>
              <div class="font-bold">{{ space }}</div>
              <ul class="marker:text-primary-500 list-disc ps-5 space-y-2 text-sm text-gray-700">
                <li v-for="(t, j) in tasks" :key="j" v-html="t.description" />
              </ul>
            </div>
          </div>
        </div>
      </template>
    </ActionCard>
  </div>
</template>

<script setup lang="ts">
import ActionCard from '@/components/ActionCard.vue';
import type { ITaskResponse, SOWPreview } from '@/models/calendar';
import { friendlyDate } from '@/helpers/dateFormat';
defineProps<{
  scopes: Record<string, ITaskResponse>;
}>();
</script>
