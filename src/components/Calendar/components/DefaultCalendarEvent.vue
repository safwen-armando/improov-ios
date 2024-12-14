<template>
  <div :class="event.classes">{{ event.label }}</div>
</template>
<script setup lang="ts">
import { CalendarEvent, type IView } from '../types';
import type { UnwrapNestedRefs } from 'vue';

defineProps<{
  view: UnwrapNestedRefs<IView>;
  event: CalendarEvent;
}>();
</script>
<style scoped></style>
