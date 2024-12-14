<template>
  <div>
    <div class="space-y-3">
      <div class="w-full bg-white rounded-lg relative">
        <div class="w-full p-3 font-semibold border-b text-center">
          <span class="text-red-600">Upload permits for {{ address }}</span>
          <span v-if="declined" class="block">
            The initial permits you uploaded was declined for "{{ declined }}"
          </span>
        </div>
        <ImageUploader class="py-3" @on:save="submitPermit" :show-close-btn="false" :is-editable="false" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { inject, ref } from 'vue';
import ImageUploader from '@/components/ImageUploader.vue';
import axios from 'axios';
import { filesToFormData, type IImageObject } from '@/models/file';
import type { TAlert } from '@/models/generic';

const emit = defineEmits<{ (e: 'on:permit-uploaded', images: string[]): void }>();

const props = defineProps<{
  address: string;
  renovationId: number;
  declined: string | null;
}>();

const uploadedImages = ref<string[]>([]);
const alert = inject('alert') as TAlert;

function submitPermit(images: IImageObject[] | File[]): void {
  axios
    .postForm(`renovations/${props.renovationId}/permits`, filesToFormData(images as File[], 'pictures'))
    .then(() => {
      alert(`Permit has been uploaded successfully. We will notify you after reviewing it.`, 'success');
      emit('on:permit-uploaded', uploadedImages.value);
    });
}
</script>
