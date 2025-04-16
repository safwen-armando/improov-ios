<template>
  <!-- Native layout -->
  <div v-if="isNativeView()" class="flex flex-col h-screen justify-between">
    <div class="mb-auto text-sm sm:text-base">
      <div class="header bg-white text-center py-3 sm:py-10">
        <Logo :size="30" />
        <h1 class="sm:text-2xl text-base-700 mt-5 mb-0 font-semibold">Welcome to Improov</h1>
      </div>
      <slot />
    </div>
    <DeviceToggle />
  </div>

  <!-- web layout -->
  <div v-else class="flex flex-col">
    <div class="bg-white h-12 px-6 sm:px-10 text-left border-b flex items-center">
      <router-link to="/" class="flex items-center">
        <Logo :size="30" />
      </router-link>
    </div>
    <slot />
    <DeviceToggle />
  </div>
</template>

<script setup lang="ts">
import Logo from '@/components/Logo.vue';
import DeviceToggle from '@/components/DeviceToggle.vue';
import { useDeviceDetection } from '@/utils/deviceDetection';

const { isNativeView } = useDeviceDetection();
</script>
