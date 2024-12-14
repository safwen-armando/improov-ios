<template>
  <div v-if="view.w === -1 || view.w === week" :data-week="week" :class="{ 'grid grid-cols-7': view.type !== 'd' }">
    <Day
      v-for="(day, i) in daysBefore"
      :key="day"
      v-bind="{ day, index: i, filler: true, showHours: !hideHours && daysBefore[0] === day, ...diffBind }"
    >
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Day>

    <Day
      v-for="(day, i) in days"
      :key="day"
      v-bind="{ day, index: i, showHours: !hideHours && i === 0 && daysBefore.length === 0, ...props }"
    >
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Day>

    <Day
      v-for="(day, i) in daysAfter"
      :key="day"
      v-bind="{ day, index: i, filler: true, showHours: false, ...diffBind }"
    >
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Day>
  </div>
</template>
<script setup lang="ts">
import { CalendarEvent, countWeeksInMonth, getDaysInWeek, type IView } from '../types';
import Day from './Day.vue';
import type { UnwrapNestedRefs } from 'vue';
interface IProps {
  view: UnwrapNestedRefs<IView>;
  events?: CalendarEvent[];
  year: number;
  month: number;
  week: number;
  lastWeek: number;
  hideHours?: boolean;
}

const props = defineProps<IProps>();
const days = getDaysInWeek(props.year, props.month, props.week);
const daysBefore: number[] = [];
const daysAfter: number[] = [];
const diffBind = { ...props } as IProps;
let difference = 7 - days.length;

if (difference > 0) {
  if (props.week === 1) {
    diffBind.week = countWeeksInMonth(props.year, props.month - 1);
    const filler = getDaysInWeek(props.year, props.month - 1, diffBind.week);
    const date = new Date(props.year, props.month - 2);

    diffBind.year = date.getFullYear();
    diffBind.month = date.getMonth() + 1;
    while (difference--) {
      daysBefore.push(filler.shift() as number);
    }
  } else if (props.week === props.lastWeek) {
    const filler = getDaysInWeek(props.year, props.month + 1, (diffBind.week = 1));
    const date = new Date(props.year, props.month + 1);

    diffBind.year = date.getFullYear();
    diffBind.month = date.getMonth();
    while (difference--) {
      daysAfter.push(filler.shift() as number);
    }
  }
}
</script>
<style scoped></style>
