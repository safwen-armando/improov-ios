<template>
  <div class="flex flex-col h-screen justify-between">
    <div class="mb-auto p-3">
      <slot />
    </div>
  </div>
</template>
<style>
.main-container {
  max-width: 545px;
  margin: auto;
}
</style>
<script setup lang="ts"></script>
