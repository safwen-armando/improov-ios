<template>
  <ul class="bg-white shadow-lg rounded-lg min-w-60 border">
    <li
      v-for="option in fileUploadingOptions"
      :key="option.id"
      class="border-b p-3 cursor-pointer text-base"
      @click="emit('onSelectOption', option)"
    >
      <div class="flex items-center justify-between w-full">
        <span> {{ option.title }} </span>
        <font-awesome-icon :icon="['fal', option.icon]" class="flex-shrink-0 size-4" />
      </div>
    </li>
  </ul>
</template>
<script setup lang="ts">
import { FILE_UPLOADER_OPTIONS, type FileUploaderInterface } from '@/models/fileUploader';

const { FILES, TAKE_PHOTO } = FILE_UPLOADER_OPTIONS;
const fileUploadingOptions: FileUploaderInterface[] = [
  { type: TAKE_PHOTO, title: 'Take Photo', icon: 'fa-camera' },
  { type: FILES, title: 'Browse Files', icon: 'fa-folder-closed' }
];
const emit = defineEmits<{
  (event: 'onSelectOption', value: FileUploaderInterface): void;
}>();
</script>
