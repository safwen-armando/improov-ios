<template>
  <div class="flex flex-col h-screen justify-between">
    <div class="mb-auto text-sm sm:text-base">
      <div class="header bg-white text-center py-3 sm:py-10">
        <Logo :size="30" />
        <h1 class="sm:text-2xl text-base-700 mt-5 mb-0 font-semibold">Welcome to Improov</h1>
      </div>
      <slot />
    </div>
  </div>
</template>
<script setup lang="ts">
import Logo from '@/components/Logo.vue';
</script>
