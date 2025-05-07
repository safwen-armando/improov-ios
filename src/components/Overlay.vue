<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 z-50">
    <slot />
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

onMounted(() => (document.body.style.overflow = 'hidden'));
onUnmounted(() => (document.body.style.overflow = 'visible'));
</script>
