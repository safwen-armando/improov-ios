<template>
  <div class="px-3 sm:px-5 lg:px-10">
    <div class="mb-6">
      <div class="flex items-center justify-start gap-2 flex-wrap mb-2">
        <h1 class="text-lg font-bold text-black">Upload Inspection Status</h1>
        <div class="text-gray-500">1234 Address</div>
      </div>
      <div class="text-sm text-gray-500">Street B, San Antonio, TX 79332</div>
    </div>

    <div class="max-w-2xl">
      <div
        @click="showImageUploader = true"
        class="border-2 border-dashed border-primary-500 bg-purple-50 rounded-xl p-12 text-center cursor-pointer hover:bg-purple-100 transition-colors"
      >
        <div class="text-primary-600 font-medium text-lg">Upload inspection here</div>
      </div>
    </div>

    <ImageUploader
      v-if="showImageUploader"
      @on:close="showImageUploader = false"
      @on:save="handleImagesSaved"
      submit-text="Upload Inspection"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, inject } from 'vue';
import ImageUploader from '@/components/ImageUploader.vue';
import type { IImageObject } from '@/models/file';
import type { TAlert } from '@/models/generic';

const showImageUploader = ref(false);
const alert = inject<TAlert>('alert');

function handleImagesSaved(images: IImageObject[] | File[]): void {
  console.log('Images saved:', images);
  showImageUploader.value = false;

  if (alert)
    alert(
      'Your inspection for "1234 Address Street B, San Antonio, TX 79332" has been uploaded successfully!',
      'success',
      3000
    );
}
</script>

<style scoped lang="scss">
.upload-area {
  :deep(.flex.flex-col.bg-white.border.border-gray-200.shadow-2xs.rounded-xl) {
    @apply border-dashed border-primary-500 bg-purple-50;

    .py-3.w-full.cursor-pointer.text-center {
      @apply text-primary-600 font-medium;
    }
  }
}
</style>
