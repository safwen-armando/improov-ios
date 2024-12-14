<template>
  <div
    class="flex items-center gap-x-3"
    :data-hour="hour"
    :class="{
      'min-h-[1.1rem]': showTime,
      'h-0': view.type === 'y',
      'h-[0.17rem] sm:h-1': view.type === 'm'
    }"
  >
    <span v-if="showTime && showHours" class="text-xs text-gray-500 w-10 text-right hour">
      {{ getTime() }}
    </span>
    <div :class="{ 'flex-1 py-0.5': showTime }" class="relative w-full">
      <div class="absolute z-10 top-0 left-0 w-full px-0.5" :class="{ relative: view.type === 'd' }">
        <template v-for="(event, i) in events" :key="i">
          <slot
            v-if="isToday(event.date)"
            name="event"
            :index="getIndex(event.date)"
            :view="view"
            :year="year"
            :month="month"
            :week="week"
            :day="day"
            :hour="hour"
            :event="event"
          >
            <DefaultCalendarEvent :view="view" :event="event" />
          </slot>
        </template>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { CalendarEvent, type IView } from '../types';
import { computed, type UnwrapNestedRefs } from 'vue';
import DefaultCalendarEvent from './DefaultCalendarEvent.vue';

const props = defineProps<{
  view: UnwrapNestedRefs<IView>;
  events?: CalendarEvent[];
  year: number;
  month: number;
  week: number;
  day: number;
  hour: number;
  showHours: boolean;
}>();

const showTime = computed(() => ['w', 'd'].includes(props.view.type));
const eventCount = {} as Record<string, number>;

function getIndex(date: Date): number {
  const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  if (eventCount[key] === undefined) {
    eventCount[key] = -1;
  }

  return (eventCount[key] += 1);
}

function isToday(date: Date): boolean {
  return (
    props.year === date.getFullYear() &&
    props.month === date.getMonth() + 1 &&
    props.day === date.getDate() &&
    props.hour === date.getHours()
  );
}

function getTime(): string {
  if (props.hour === 1) {
    return '12 AM';
  } else if (props.hour === 13) {
    return '12 PM';
  } else if (props.hour > 13) {
    return `${props.hour - 13} PM`;
  } else {
    return `${props.hour - 1} AM`;
  }
}
</script>
<style scoped></style>
