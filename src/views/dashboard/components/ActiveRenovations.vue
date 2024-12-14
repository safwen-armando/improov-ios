<script setup lang="ts">
import { e } from '@/models/lang.ts';
</script>

<template>
  <div
    v-for="(address, i) in [
      { street_address: '47 W 13th St', city: 'New York', state: 'NY', zip: '10011' },
      { street_address: '80 Washington Square E', city: 'New York', state: 'NY', zip: '10003' }
    ]"
    :key="i"
    class="flex rounded-xl items-center gap-x-3 bg-primary-800 mb-3 p-2"
  >
    <div>
      <img
        class="rounded-full size-14"
        src="https://improov-storage.s3.us-east-2.amazonaws.com/property-images/1379/1.jpeg"
        alt="Avatar"
      />
    </div>
    <div class="flex items-center gap-x-4 flex-1">
      <div class="grow">
        <h3 class="font-semibold text-gray-100">{{ address.street_address }}</h3>
        <p class="text-xs uppercase text-gray-300">{{ address.city }} {{ address.state }} {{ address.zip }}</p>
        <div class="flex justify-between items-center mt-1 text-gray-100 gap-x-3 mb-1">
          <button class="bg-primary-300 rounded-full px-3 py-1.5 w-full shadow-lg">{{ e('show-tasks') }}</button>
          <button class="bg-black rounded-full px-3 py-1.5 w-full shadow-lg">{{ e('open-map') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
