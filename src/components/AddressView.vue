<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

defineProps<{ address: string }>();
</script>

<template>
  <div class="flex gap-2 items-center">
    <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-primary-500" />
    <span>{{ address.replace(', USA', '') }}</span>
  </div>
</template>

<style scoped></style>
