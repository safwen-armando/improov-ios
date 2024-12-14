<template>
  <div class="relative">
    <input type="file" :accept="accept" class="hidden" ref="fileUploader" @change="handleImageUpload" />
    <div v-if="uploaderStatus === COMPLETED && fileInfo" class="rounded-lg bg-white p-3">
      <div class="flex gap-2">
        <font-awesome-icon :icon="['fal', 'files']" class="flex-shrink-0 size-4 text-primary-800 pt-1" />
        <div class="md:flex w-full">
          <div class="md:w-2/3">
            <div class="text-xs text-primary-800 font-semibold mb-1">
              {{ fileInfo.fullName }}
            </div>
            <div class="text-black text-xs">
              {{ fileInfo.fileName }} | {{ fileInfo.size }} |
              {{ fileInfo.fileExtension }}
            </div>
            <div class="text-xs">
              Uploaded on {{ fileInfo.date }} at
              {{ fileInfo.time }}
            </div>
          </div>
          <div class="text-right md:w-1/3 my-auto">
            <Popper placement="auto-start">
              <Button is-outline class="py-1 text-xs"> Replace </Button>
              <template #content="{ close }">
                <UploadingOptions @on-select-option="handleFileUploaderTypeSelect($event, close)" />
              </template>
            </Popper>
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="uploaderStatus === FAILED" class="relative flex w-full justify-center select-none text-center">
      <div
        class="h-32 w-full border border-dashed relative rounded-xl flex items-center justify-center flex-col gap-1 cursor-pointer border-red-350 bg-red-75"
      >
        <font-awesome-icon
          :icon="['far', 'circle-xmark']"
          fill="text-primary-500"
          color="red"
          class="flex-shrink-0 size-11 text-red-350 my-2"
        />

        <div class="text-red-350">Selected file exceeds limit(286MB)</div>

        <Popper placement="auto-start">
          <span class="text-blue-500 mb-1">Select a new file</span>
          <template #content="{ close }">
            <UploadingOptions @on-select-option="handleFileUploaderTypeSelect($event, close)" />
          </template>
        </Popper>
      </div>
    </div>
    <div v-else class="relative flex justify-center select-none">
      <Popper class="w-full" placement="auto" offset-distance="-100px">
        <div
          class="h-32 w-full border border-dashed relative rounded-xl flex items-center border-primary-800 bg-white justify-center flex-col gap-1 cursor-pointer text-center"
          :class="{
            'shadow-xl shadow-primary-500/50': uploaderStatus === ACTIVATED || uploaderStatus === STARTED
          }"
        >
          <font-awesome-icon :icon="icon" fill="text-primary-500" class="flex-shrink-0 size-16 !text-primary-800" />
          <div v-if="!uploadedFile" class="text-primary-800">
            {{ placeholder }}
          </div>
          <div v-else-if="uploaderStatus === STARTED && uploadedFile">
            <div class="my-1 font-semibold">
              Uploading <span class="text-black"> {{ uploadedFile.name }}</span>
            </div>
            <ProgressBar max="100" :value="progress" class="my-1" />
          </div>
        </div>
        <template #content="{ close }">
          <UploadingOptions @on-select-option="handleFileUploaderTypeSelect($event, close)" />
        </template>
      </Popper>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  UPLOADING_STATUS,
  type FileDataType,
  type FileUploaderInterface,
  FILE_UPLOADER_OPTIONS
} from '@/models/fileUploader';
import Button from '@/components/Form/Button.vue';
import ProgressBar from '@/components/ProgressBar.vue';

import { formatDate, getFormattedTime } from '@/helpers/dateFormat';
import Popper from 'vue3-popper';
import UploadingOptions from '@/components/Form/fileUploader/UploadingOptions.vue';
import { Camera, CameraResultType, CameraSource, CameraDirection } from '@capacitor/camera';
const { PENDING, ACTIVATED, STARTED, COMPLETED, FAILED } = UPLOADING_STATUS;
const uploaderStatus = ref<string>(PENDING);
const fileUploader = ref<HTMLInputElement | null>(null);
const progress = ref<number>(25);
const interval = ref<number>(0);
const emit = defineEmits<{
  (event: 'update:modelValue', value: File | null): void;
}>();
const props = withDefaults(
  defineProps<{
    modelValue: File | null;
    accept?: string;
    icon?: string[];
    placeholder?: string;
    failed?: boolean;
  }>(),
  {
    accept: '*',
    icon: () => ['far', 'cloud-arrow-up'],
    placeholder: 'Upload your file here',
    failed: false
  }
);
const uploadedFile = computed({
  get() {
    return props.modelValue;
  },
  set(newData: File | null) {
    emit('update:modelValue', newData);
  }
});
const fileInfo = computed((): FileDataType | null => {
  if (uploadedFile.value) {
    const { name = '', size, lastModified } = uploadedFile.value;
    const lastModifiedDate = new Date(lastModified);
    const parsedSize = (size / 1024).toFixed(2);
    const nameParts = name.split('.');
    const fileExtension = nameParts.pop() || '';
    const fileName = nameParts.join('.');
    return {
      fullName: name,
      size: `${parsedSize} MB`,
      fileName,
      fileExtension,
      date: formatDate(lastModifiedDate),
      time: getFormattedTime(lastModifiedDate)
    };
  }
  return null;
});
const handleFileUploaderTypeSelect = async (selectedOption: FileUploaderInterface, close: () => void) => {
  uploaderStatus.value = STARTED;
  const { type } = selectedOption;
  const { FILES, PHOTO_ALBUMS, TAKE_PHOTO } = FILE_UPLOADER_OPTIONS;
  if (type === PHOTO_ALBUMS || type === FILES) {
    progress.value = 25;
    if (fileUploader.value) {
      uploadedFile.value = null;
      fileUploader.value.value = '';
      fileUploader.value.click();
    }
  } else if (type === TAKE_PHOTO) {
    uploadedFile.value = null;
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      direction: CameraDirection.Rear
      // saveToGallery: true
    });
    const file = new File([image.base64String || ''], `${Date.now()}.${image.format}`);
    uploadedFile.value = file;
    progress.value = 25;
    interval.value = setInterval(() => {
      progress.value += 25;
      if (progress.value >= 100) {
        clearInterval(interval.value);
        if (props.failed) {
          uploaderStatus.value = FAILED;
        } else {
          uploaderStatus.value = COMPLETED;
        }
      }
    }, 1000);
  }
  close();
};
const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const files = target.files as FileList;
  if (files.length) {
    uploadedFile.value = files[0];
  }
  interval.value = setInterval(() => {
    progress.value += 25;
    if (progress.value >= 100) {
      clearInterval(interval.value);
      if (props.failed) {
        uploaderStatus.value = FAILED;
      } else {
        uploaderStatus.value = COMPLETED;
      }
    }
  }, 1000);
};
</script>

<style lang="scss" scoped>
:deep(svg.svg-inline--fa) path {
  color: inherit;
}
</style>
