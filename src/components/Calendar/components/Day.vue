<template>
  <div
    v-show="view.d === -1 || view.d === day"
    class="overflow-y-auto"
    :class="{ 'invisible': filler && view.type === 'y', 'border overflow-hidden': view.type !== 'd' }"
    :data-day="day"
  >
    <div class="text-center">
      <span :class="{ 'active-day': sameDay }">{{ day }}</span>
    </div>
    <Hour v-for="hour in 24" :key="hour" v-bind="{ hour, ...props }">
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Hour>
  </div>
</template>
<script setup lang="ts">
import { CalendarEvent, type IView } from '../types';
import Hour from './Hour.vue';
import type { UnwrapNestedRefs } from 'vue';

const props = defineProps<{
  view: UnwrapNestedRefs<IView>;
  events?: CalendarEvent[];
  year: number;
  month: number;
  week: number;
  day: number;
  index: number;
  showHours: boolean;
  filler?: boolean;
}>();
const today = new Date();
const sameDay =
  today.getFullYear() === props.year && today.getMonth() === props.month - 1 && today.getDate() === props.day;
</script>
<style scoped></style>
