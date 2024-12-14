<template>
  <div v-if="view.m === -1 || view.m + 1 === month" :data-month="month">
    <div class="heading">
      <div class="col-span-7 font-bold mb-2">{{ months[month - 1].name }} - {{ year }}</div>
      <div v-if="view.type === 'd'" class="text-center">{{ getDay(view) }}</div>
      <div v-else class="grid grid-cols-7">
        <div v-for="day in daysOfWeek" :key="day" class="text-center uppercase text-xs">
          {{ day }}
        </div>
      </div>
    </div>

    <Week v-for="week in weeks" :key="week" v-bind="{ week, lastWeek: weeks, ...props }">
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Week>
  </div>
</template>
<script setup lang="ts">
import { CalendarEvent, countWeeksInMonth, type IView, months } from '../types';
import Week from './Week.vue';
import { computed, type UnwrapNestedRefs } from 'vue';

const props = defineProps<{
  view: UnwrapNestedRefs<IView>;
  events?: CalendarEvent[];
  year: number;
  month: number;
  hideHours?: boolean;
}>();

const daysOfWeek: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
const weeks = computed(() => countWeeksInMonth(props.year, props.month));

function getDay(view: UnwrapNestedRefs<IView>) {
  const date = new Date(view.y, view.m, view.d);
  return daysOfWeek[date.getDay()];
}
</script>
<style scoped></style>
