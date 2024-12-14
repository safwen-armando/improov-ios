<template>
  <div :class="{ 'grid grid-cols-4 gap-5 items-start ': view.type === 'y' }" :data-year="year">
    <Month v-for="month in 12" :key="month" v-bind="{ month, ...props }">
      <template #event="param">
        <slot name="event" v-bind="param" />
      </template>
    </Month>
  </div>
</template>
<script setup lang="ts">
import { CalendarEvent, type IView } from '../types';
import Month from './Month.vue';
import type { UnwrapNestedRefs } from 'vue';

const props = defineProps<{
  view: UnwrapNestedRefs<IView>;
  events?: CalendarEvent[];
  year: number;
  hideHours?: boolean;
}>();
</script>
<style scoped></style>
