<template>
  <div class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-20">
    <div class="bg-white rounded-xl shadow-lg w-[350px] sm:w-[400px] md:w-[500px] lg:w-[600px] max-w-full relative p-0">
      <div v-if="editingImage" class="px-1 sm:px-3">
        <ImageEditor
          :img="editingImage.dataUrl"
          :name="editingImage.name"
          @on:save="
            (dataUrl) => {
              if (editing !== null) images[editing].dataUrl = dataUrl;
              setEditing(null);
            }
          "
          @on:close="setEditing(null)"
        />
      </div>
      <div v-else>
        <div class="flex items-center justify-between px-5 pt-5 pb-2">
          <span class="font-semibold text-base">Add Photos for submission</span>
          <span class="cursor-pointer" @click="emit('on:close')">
            <FontAwesomeIcon icon="fa-regular fa-circle-xmark" class="size-6" />
          </span>
        </div>
        <hr />
        <div class="py-2">
          <div v-if="images.length" class="px-5 pt-3 pb-2 max-h-[60vh] overflow-y-auto">
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
              <div v-for="(img, i) in images" :key="i" class="relative">
                <img
                  :src="img.dataUrl"
                  class="w-full h-56 object-cover rounded-lg border border-gray-200 shadow-sm"
                  :alt="img.name"
                />
                <!-- Action overlay always visible -->
                <div
                  class="absolute bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm flex justify-center gap-2 py-1 rounded-b-lg"
                >
                  <button
                    @click="setEditing(i)"
                    class="text-primary-600 hover:text-primary-800 font-semibold text-xs px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    @click="images.splice(i, 1)"
                    class="text-red-500 hover:text-red-700 font-semibold text-xs px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-2 px-5 py-2">
            <div
              class="flex items-center gap-3 cursor-pointer py-3 rounded-lg hover:bg-gray-100"
              @click="getPicture(true)"
            >
              <FontAwesomeIcon icon="fa-solid fa-camera" class="size-6" />
              <span class="font-medium text-gray-800">Take a Picture</span>
            </div>
            <div
              class="flex items-center gap-3 cursor-pointer py-3 rounded-lg hover:bg-gray-100"
              @click="getPicture(false)"
            >
              <FontAwesomeIcon icon="fa-regular fa-image" class="size-6" />
              <span class="font-medium text-gray-800">Upload from Gallery</span>
            </div>
          </div>
          <div v-if="images.length" class="px-5 py-5">
            <Button @click="save" class="w-full font-semibold py-3 rounded-lg shadow transition">
              {{ submitText || 'Submit' }}
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { Camera, CameraResultType, type GalleryPhoto, type Photo } from '@capacitor/camera';
import { CapacitorException } from '@capacitor/core';
import uniqid from 'uniqid';
import { getIsoDate } from '@/helpers/dateFormat.ts';
import type { IImageObject } from '@/models/file';
import ImageEditor from '@/components/ImageEditor.vue';
import Button from './Form/Button.vue';

const emit = defineEmits<{
  (e: 'on:save', images: IImageObject[] | File[]): void;
  (e: 'on:close'): void;
  (e: 'on:edit-start', i: number): void;
  (e: 'on:edit-end', i: number): void;
}>();

defineProps<{
  submitText?: string;
}>();

const images = ref<IImageObject[]>([]);
const editing = ref<number | null>(null);
const dateString = getIsoDate(new Date());

const editingImage = computed(() =>
  editing.value !== null && images.value[editing.value] ? images.value[editing.value] : null
);

function setEditing(index: number | null): void {
  if (index === null) {
    emit('on:edit-end', editing.value as number);
  } else {
    emit('on:edit-start', index);
  }
  editing.value = index;
}

function addImage(image: Photo | GalleryPhoto) {
  const name = `${uniqid(dateString + '-')}.${image.format}`;
  if ((image as Photo).dataUrl !== undefined) {
    images.value.push({ name: `Capture-${name}`, dataUrl: (image as Photo).dataUrl as string });
  } else {
    images.value.push({ name: `Upload-${name}`, dataUrl: image.webPath as string });
  }
}

async function getPicture(isNew: boolean): Promise<void> {
  const quality = 100;
  if (isNew) {
    Camera.getPhoto({ quality, resultType: CameraResultType.DataUrl }).then(addImage).catch(onCapacitorError);
  } else {
    Camera.pickImages({ quality })
      .then(({ photos }) => photos.map(addImage))
      .catch(onCapacitorError);
  }
}

function onCapacitorError(error: CapacitorException) {
  if (error.message.toLowerCase() !== 'user cancelled photos app') {
    throw error;
  }
}

async function save() {
  emit('on:save', images.value);
  emit('on:close');
}
</script>
<style scoped lang="scss"></style>
