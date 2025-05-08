<template>
  <div class="inline-flex items-center sm:gap-x-3 gap-x-2">
    <span
      class="flex items-center justify-center text-xs sm:text-sm w-8 h-4 sm:w-7 sm:h-7 rounded-full border"
      :class="{
        'text-white bg-red-600 border-red-600': type === 'failed',
        'text-white bg-primary-800 border-primary-800': type === 'passed',
        'border-gray-300': !type
      }"
    >
      {{ number }}
    </span>
    <slot
      ><span class="grow">{{ text }}</span></slot
    >
  </div>
</template>
<script setup lang="ts">
defineProps<{
  number: number | string;
  text?: string;
  type?: 'passed' | 'failed';
}>();
</script>
<style scoped lang="scss"></style>
