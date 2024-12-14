<template>
  <div>
    <div v-for="(tasks, space, i) in event.data.scopes as SOWPreview" :key="i" class="py-1">
      <div class="font-semibold capitalize text-gray-900 mb-1.5">{{ space.replace('-', ' ') }}</div>
      <div
        v-for="(task, j) in tasks"
        :key="j"
        class="sm:p-2.5 p-1 px-2 bg-gray-100 text-gray-700 rounded-sm mb-1 w-full border-s-4 border-primary-500"
        v-html="task.description"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import type { CalendarEvent } from '@/components/Calendar/types';
import type { SOWPreview } from '@/models/calendar.ts';

defineProps<{ renovationId: number; event: CalendarEvent }>();
</script>
<style scoped></style>
