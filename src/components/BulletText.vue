<template>
  <component
    :is="is"
    class="relative before:absolute before:top-1/2 before:start-0 ps-3 before:-translate-y-1/4 before:size-[0.3rem] before:bg-primary-500 before:rounded-full"
  >
    <slot><span v-html="text" /></slot>
  </component>
</template>
<script setup lang="ts">
withDefaults(
  defineProps<{
    text?: string;
    is?: string;
  }>(),
  {
    is: 'span'
  }
);
</script>
<style scoped lang="scss"></style>
