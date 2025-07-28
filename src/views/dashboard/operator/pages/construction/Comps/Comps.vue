<template>
  <div class="-mt-5 md:-mt-10 sticky top-24 left-0 w-full">
    <div v-if="isLoadingComps" class="flex justify-center items-center h-full p-20">
      <Loading size="lg" />
    </div>
    <SavedComps v-else :comps-data="compsData" :is-loading-comps="isLoadingComps" @close="showComps = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';

import Loading from '@/components/Loading.vue';
import SavedComps from '@/components/SavedComps.vue';
import type { CompData } from '@/models/property';

const showComps = ref<boolean>(false);
const compsData = ref<CompData>({});
const isLoadingComps = ref<boolean>(false);

async function viewComparables() {
  isLoadingComps.value = true;
  showComps.value = true;
  try {
    const compsResponse = await axios.get(`properties/44860/get-comps`);
    compsData.value = compsResponse.data;
  } catch (error) {
    console.error('Error fetching comparables:', error);
  } finally {
    isLoadingComps.value = false;
  }
}

viewComparables();
</script>
