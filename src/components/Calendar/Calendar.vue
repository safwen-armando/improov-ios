<template>
  <div class="calendar-wrapper">
    <slot name="navigation">
      <CalendarNavigation :view="v" />
    </slot>
    <div class="calendar mt-3" ref="calendar">
      <Year :view="v" :key="v.y" :year="v.y" :events="events" :hide-hours="hideHours">
        <template #event="param">
          <slot name="event" v-bind="param" />
        </template>
      </Year>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import Year from './components/Year.vue';
import { CalendarEvent, countWeeksInMonth, getWeekOfDay, type IView, months, type viewTypes } from './types';
import CalendarNavigation from '@/components/Calendar/components/CalendarNavigation.vue';

const props = defineProps<{
  events?: CalendarEvent[];
  view?: viewTypes;
  startDate?: Date;
  hideHours?: boolean;
}>();

let lastDate: Date;
const calendar = ref<HTMLElement>();
const today = props.startDate ?? new Date();
const v = reactive<IView>({
  type: 'w',
  display: computed(display),
  navigate: navigate,
  setType: setView,
  y: 0,
  m: 0,
  w: 0,
  d: 0
});

setDate(today);
setView(props.view || 'm');

function display(): string {
  if (v.type === 'w') {
    return `Week ${v.w}`;
  } else if (v.type === 'm') {
    return months[v.m].shortName;
  }

  return `${months[v.m].shortName} ${v.d}, ${v.y}`;
}

function navigate(advance: boolean): void {
  const increment = advance ? 1 : -1;
  if (v.type === 'd') {
    return setDate(new Date(v.y, v.m, v.d + increment));
  } else if (v.type === 'm') {
    return setDate(new Date(v.y, v.m + increment, 1));
  } else if (v.type === 'y') {
    return setDate(new Date(v.y + increment, 1, 1));
  }

  const week = v.w + (advance ? 1 : -1);
  if (week === 0) {
    const lastDate = new Date(v.y, v.m, 0);
    setDate(lastDate);
    v.w = getWeekOfDay(lastDate);
  } else if (week > countWeeksInMonth(v.y, v.m)) {
    setDate(new Date(v.y, v.m + 1, 1));
    v.w = 1;
  } else {
    v.w = week;
  }
}

function setDate(date: Date): void {
  v.y = date.getFullYear();
  v.m = date.getMonth();
  v.w = getWeekOfDay(date);
  v.d = date.getDate();
  lastDate = date;
  setView(v.type);
}

function setView(type: viewTypes): void {
  v.type = type;

  if (type === 'y') {
    v.m = v.w = v.d = -1;
  } else if (type === 'm') {
    v.w = v.d = -1;
  } else if (type === 'w') {
    v.d = -1;
    v.w = getWeekOfDay(today);
  } else {
    if (!v.w) {
      v.w = getWeekOfDay(lastDate);
    }
    // when setting view to day, week must correspond to specified day
    v.d = lastDate.getDate();
  }
}
</script>
<style scoped></style>
