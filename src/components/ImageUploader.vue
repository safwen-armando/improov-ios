<template>
  <div>
    <div v-if="editing !== null" class="px-1 sm:px-3">
      <ImageEditor
        :img="images[editing].dataUrl"
        :name="images[editing].name"
        @on:save="(dataUrl) => (images[editing as number].dataUrl = dataUrl)"
        @on:close="setEditing(null)"
      />
    </div>

    <div :class="{ hidden: editing !== null }">
      <span v-if="showCloseBtn" class="absolute right-0 p-2 cursor-pointer" @click="emit('on:close')">
        <FontAwesomeIcon icon="fa-duotone fa-circle-xmark" class="size-7 sm:size-8" />
      </span>
      <div class="flex flex-col max-h-[calc(100vh-4rem)]">
        <div
          v-if="hasImages"
          :class="{ 'grid pt-2 grow grid-cols-1 pb-4 sm:grid-cols-3 gap-3': isEditable }"
          class="border-b overflow-y-auto"
        >
          <div
            v-for="(img, i) in images"
            :key="i"
            :class="{ 'flex border-b last:border-b-0 py-2 first:pt-0 gap-3': !isEditable }"
          >
            <div
              :class="{ 'h-40 rounded-lg border bg-gray-200': isEditable, 'h-10 rounded-sm w-24': !isEditable }"
              class="relative overflow-hidden"
            >
              <img :src="img.dataUrl" class="h-full rounded-lg mx-auto" alt="" />
              <div v-if="isEditable" class="img-action">
                <div class="text-red-500" @click="images.splice(i, 1)">Delete</div>
                <div class="border-l border-gray-400" @click="setEditing(i)">Edit</div>
              </div>
            </div>
            <div v-if="!isEditable">
              <div class="text-xs sm:text-base">{{ img.name }}</div>
              <div class="text-red-500 py-1" role="button" @click="images.splice(i, 1)">Delete</div>
            </div>
          </div>
        </div>
        <template v-else>
          <slot name="placeholder" />
        </template>

        <div class="space-y-4" :class="{ 'py-2': hasImages, 'pt-2 pb-3': !hasImages && isEditable }">
          <div class="grid grid-cols-2 gap-x-3 sm:px-10 grow w-full">
            <Button is-outline class="sm:px-10 sm:py-3" @click="getPicture(false)">Upload File</Button>
            <Button :is-outline="hasImages" class="sm:px-10 sm:py-3 ms-3 whitespace-nowrap" @click="getPicture(true)">
              Take a Picture
            </Button>
          </div>
          <Button v-if="hasImages" class="py-3 px-3 sm:px-10 w-full" @click="save">Submit</Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts"></script>
<script setup lang="ts">
import { computed, ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import ImageEditor from '@/components/ImageEditor.vue';
import { blobFromUrl, blobToDataURL, dataURItoFile, type IImageObject } from '@/models/file';
import { Camera, CameraResultType, type GalleryPhoto, type Photo } from '@capacitor/camera';
import { getIsoDate } from '@/helpers/dateFormat.ts';
import { CapacitorException } from '@capacitor/core';
import uniqid from 'uniqid';

const emit = defineEmits<{
  (e: 'on:save', images: IImageObject[] | File[]): void;
  (e: 'on:close'): void;
  (e: 'on:edit-start', i: number): void;
  (e: 'on:edit-end', i: number): void;
}>();

const props = withDefaults(
  defineProps<{
    isEditable?: boolean;
    showCloseBtn?: boolean;
    resultType?: 'data-url' | 'file';
  }>(),
  {
    isEditable: true,
    showCloseBtn: true,
    resultType: 'file'
  }
);

const images = ref<IImageObject[]>([]);
const editing = ref<number | null>(null);
const hasImages = computed(() => images.value.length > 0);
const dateString = getIsoDate(new Date());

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
  for (const img of images.value) {
    if (img.dataUrl.startsWith('blob:')) {
      img.dataUrl = await blobFromUrl(img.dataUrl).then(blobToDataURL);
    }
  }

  if (props.resultType === 'file') {
    emit(
      'on:save',
      images.value.map((img) => dataURItoFile(img.dataUrl, img.name))
    );
  } else {
    emit('on:save', images.value);
  }
}
</script>
<style scoped lang="scss">
.img-action {
  @apply absolute bottom-0 left-0 bg-white w-full backdrop-blur-sm bg-white/60 grid grid-flow-col;
  div {
    @apply text-center py-2 px-3 font-semibold cursor-pointer;
  }
}
</style>
