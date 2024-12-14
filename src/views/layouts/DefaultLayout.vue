<template>
  <div class="flex flex-col h-screen justify-between">
    <div class="mb-auto p-3">
      <div class="flex flex-col h-screen bg-image">
        <div class="mb-auto">
          <div class="header text-center py-3 sm:py-10">
            <Logo size="40" />
          </div>
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import Logo from '@/components/Logo.vue';
</script>
<style lang="scss" scoped>
.bg-image {
  @apply bg-cover;
  background: #f4f4f4 url('@/assets/images/bg.svg') no-repeat center;
}
</style>
