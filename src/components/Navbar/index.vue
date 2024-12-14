<template>
  <div
    class="flex gap-x-3 sm:gap-x-4 text-xs sm:text-base items-center justify-center sm:items-stretch sm:justify-start"
  >
    <RouterLink to="/" class="py-2">Overview</RouterLink>
    <RouterLink to="/" class="py-2">Calendar</RouterLink>
    <RouterLink :to="{ name: 'scope-of-work' }" :class="{ 'py-2': true, 'active': $route.name === 'scope-of-work' }">
      Scope of Work
    </RouterLink>
    <RouterLink to="/" class="py-2">Permits</RouterLink>
    <RouterLink to="/" class="py-2">Inspection</RouterLink>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.active {
  @apply border-b-2 border-primary-800;
}
</style>
