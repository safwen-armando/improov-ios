<template>
  <div v-if="showToggle" class="device-toggle fixed bottom-4 right-4 z-[999]">
    <button
      @click="toggleDevice"
      class="bg-primary-800 text-white px-3 py-2 rounded-md text-sm flex items-center shadow-lg hover:bg-primary-900"
    >
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDeviceDetection } from '@/utils/deviceDetection';

const { currentDevice, toggleDeviceView } = useDeviceDetection();

const showToggle = computed(() => import.meta.env.VITE_DEBUG_MODE === 'true');

const buttonText = computed(() => (currentDevice.value === 'native' ? 'Switch to Web View' : 'Switch to Native View'));

function toggleDevice() {
  toggleDeviceView();
}
</script>
