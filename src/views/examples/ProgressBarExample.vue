<template>
  <ProgressBar :percentage="percentage" show-percentage />

  <ProgressBar
    class="mt-4"
    :percentage="percentage"
    type="step"
    text-class="text-primary-500 -ms-2"
    :steps="['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4']"
  />

  <ProgressBar :percentage="percentage" type="circular" show-percentage class="size-20" :pad="4" />
</template>

<script setup lang="ts">
import ProgressBar from '@/components/ProgressBar.vue';
import { ref } from 'vue';

const percentage = ref(0);
setInterval(() => {
  percentage.value = Math.min(100, (percentage.value += 1));
}, 100);
</script>
