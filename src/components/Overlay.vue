<template>
  <div class="fixed inset-0 bg-black/75 z-10">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

onMounted(() => (document.body.style.overflow = 'hidden'));
onUnmounted(() => (document.body.style.overflow = 'visible'));
</script>
