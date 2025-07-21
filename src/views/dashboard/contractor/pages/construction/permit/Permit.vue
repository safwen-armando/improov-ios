<template>
  <div class="px-3 sm:px-5 lg:px-10 border py-5 md:py-10 rounded-lg bg-white space-y-5 max-w-xl">
    <div>
      <div class="space-y-1">
        <h1 class="text-lg font-bold text-black">Upload Permit Status</h1>
        <div class="text-gray-500">1234 Address Street B, San Antonio, TX 79332</div>
      </div>
    </div>

    <hr />

    <div class="space-y-3">
      <div>
        <label class="text-sm text-gray-500">Permit Number</label>
        <Input class="border w-full" placeholder="Enter Permit Number" />
      </div>
      <div>
        <div
          @click="showImageUploader = true"
          class="border-2 border-dashed border-primary-500 bg-purple-50 rounded-xl w-full h-40 flex items-center justify-center text-center cursor-pointer hover:bg-purple-100 transition-colors"
        >
          <div class="text-primary-600 font-medium text-lg">Upload permit here</div>
        </div>
      </div>
    </div>

    <ImageUploader
      v-if="showImageUploader"
      @on:close="showImageUploader = false"
      @on:save="handleImagesSaved"
      submit-text="Upload Permit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, inject } from 'vue';
import ImageUploader from '@/components/ImageUploader.vue';
import type { IImageObject } from '@/models/file';
import type { TAlert } from '@/models/generic';
import Input from '@/components/Form/Input.vue';

const showImageUploader = ref(false);
const alert = inject<TAlert>('alert');

function handleImagesSaved(images: IImageObject[] | File[]): void {
  console.log('Permit images saved:', images);
  showImageUploader.value = false;

  if (alert)
    alert(
      'Your permit for "1234 Address Street B, San Antonio, TX 79332" has been uploaded successfully!',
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
