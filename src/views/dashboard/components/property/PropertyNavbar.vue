<template>
  <div class="flex gap-1 sm:gap-3 text-xs sm:text-sm mx-auto w-fit">
    <div
      v-for="(item, i) in menu"
      :key="i"
      :class="{ '!border-primary-800 font-semibold text-gray-700': item.label === activeNav }"
      class="items-center border-b-2 px-3 sm:px-4 pb-2 border-transparent text-gray-500 cursor-pointer relative"
      @click="emit('on:change', (activeNav = item.label))"
    >
      <span class="hidden sm:inline">{{ item.label }}</span>
      <span class="sm:hidden">
        {{ item.label.includes(' ') ? abbreviate(item.label) : item.label }}
      </span>
      <span v-if="notifications.includes(item.label)" class="flex absolute top-0 end-0 size-2">
        <span class="animate-ping absolute inline-flex size-full rounded-full bg-red-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full size-2 bg-red-500"></span>
      </span>
    </div>
  </div>
</template>
<script lang="ts">
export interface INavItem {
  label: string;
  notification?: number;
}

export const defaultMenuItems = [
  { label: 'Overview' },
  { label: 'Calendar' },
  { label: 'Scopes Of Work' },
  { label: 'Permits' },
  { label: 'Inspection' }
];
</script>
<script setup lang="ts">
import { ref } from 'vue';
import { abbreviate } from '@/helpers/string';

const emit = defineEmits<{
  (e: 'on:change', name: string): void;
}>();

const props = withDefaults(
  defineProps<{
    items?: INavItem[];
    active?: string;
    hide?: string[];
    notifications?: string[];
  }>(),
  {
    items: () => defaultMenuItems,
    active: 'Overview',
    hide: () => [],
    notifications: () => []
  }
);

const activeNav = ref(props.active);
const menu = props.items.filter((m) => !props.hide.includes(m.label));
</script>
