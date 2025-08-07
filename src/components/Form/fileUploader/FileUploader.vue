<template>
  <div class="relative">
    <input type="file" :accept="accept" :multiple="multiple" class="hidden" ref="input" @change="handleImageUpload" />
    <!-- File Uploading Progress Form -->
    <div
      :class="
        minimal
          ? ''
          : 'flex flex-col bg-white border border-gray-200 shadow-2xs rounded-xl dark:bg-neutral-800 dark:border-neutral-700'
      "
    >
      <Popper
        v-if="Object.keys(uploads).length === 0 && allowPhoto"
        :class="minimal ? '' : 'w-full'"
        placement="auto"
        offset-distance="-100px"
      >
        <div
          :class="
            minimal
              ? 'flex items-center gap-x-2 cursor-pointer text-primary-800'
              : 'py-3 w-full cursor-pointer text-center'
          "
        >
          <div v-if="minimal" class="text-xs">{{ placeholder }}</div>
          <FontAwesomeIcon
            :icon="icon"
            fill="text-primary-500"
            :class="minimal ? 'flex-shrink-0 size-4 !text-primary-500' : 'flex-shrink-0 size-8 !text-primary-800'"
          />
          <div v-if="!minimal" class="text-primary-800">{{ placeholder }}</div>
        </div>
        <template #content="{ close }">
          <UploadingOptions @on-select-option="handleFileUploaderTypeSelect($event, close)" />
        </template>
      </Popper>
      <div v-else-if="Object.keys(uploads).length === 0 && !allowPhoto" :class="minimal ? '' : 'p-4 md:p-5 space-y-7'">
        <div
          role="button"
          @click="inputElement.click()"
          :class="minimal ? 'flex items-center gap-x-2 cursor-pointer' : 'py-3 w-full cursor-pointer text-center'"
        >
          <div v-if="minimal" class="text-base text-primary-800 font-semibold">
            {{ placeholder }}
          </div>
          <FontAwesomeIcon
            icon="fa-solid fa-camera-alt"
            :class="minimal ? 'flex-shrink-0 size-5 !text-primary-800' : 'flex-shrink-0 size-8'"
          />
          <div v-if="!minimal" class="text-primary-800">{{ placeholder }}</div>
        </div>
      </div>
      <div v-else :class="minimal ? '' : 'p-4 md:p-5 space-y-7'">
        <div v-for="(tmpFile, name) in uploads" :key="name">
          <!-- Uploading File Content -->
          <div :class="minimal ? 'mb-1 flex justify-between items-center' : 'mb-2 flex justify-between items-center'">
            <div class="flex items-center gap-x-3 flex-1 min-w-0">
              <span
                :class="
                  minimal
                    ? 'size-4 flex justify-center items-center text-gray-500'
                    : 'size-8 flex justify-center items-center border border-gray-200 text-gray-500 rounded-lg dark:border-neutral-700 dark:text-neutral-500'
                "
              >
                <FontAwesomeIcon icon="fa-light fa-file" :class="minimal ? 'shrink-0 size-3' : 'shrink-0 size-5'" />
              </span>

              <!-- This div will grow and shrink properly -->
              <div class="min-w-0 flex-1">
                <p
                  :class="[
                    minimal
                      ? 'text-xs font-medium text-gray-800 dark:text-white'
                      : 'text-sm font-medium text-gray-800 dark:text-white',
                    { '!text-red-600': tmpFile.error !== undefined }
                  ]"
                  class="truncate"
                  :title="name"
                >
                  {{ name }}
                </p>
                <p class="text-xs text-gray-500 dark:text-neutral-500">
                  {{ tmpFile.size === undefined ? 'Uploading...' : (tmpFile.size / 1024).toFixed(2).concat(' KB') }}
                </p>
              </div>
            </div>

            <div class="inline-flex items-center gap-x-2">
              <button
                type="button"
                class="relative text-gray-500 hover:text-red-500 focus:outline-hidden focus:text-red-800"
                @click="remove(name)"
              >
                <FontAwesomeIcon
                  icon="fa-light fa-trash-can"
                  :class="minimal ? 'shrink-0 size-3' : 'shrink-0 size-4'"
                />
                <span class="sr-only">Delete</span>
              </button>
            </div>
          </div>

          <!-- End Uploading File Content -->

          <!-- Progress Bar -->
          <ProgressBar :percentage="tmpFile.progress ?? 100" :fill="tmpFile.error ? 'red-600' : void 0" />
          <!-- End Progress Bar -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, type Ref, useTemplateRef } from 'vue';
import { type FileUploaderInterface, FILE_UPLOADER_OPTIONS } from '@/models/fileUploader';

import Popper from 'vue3-popper';
import UploadingOptions from '@/components/Form/fileUploader/UploadingOptions.vue';
import { Camera, CameraResultType, CameraSource, CameraDirection } from '@capacitor/camera';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import ProgressBar from '@/components/ProgressBar.vue';
import axios from 'axios';
import { e } from '@/models/lang.ts';
import { dataURItoFile, type TempFile } from '@/models/file.ts';

const emit = defineEmits<{
  (e: 'changed', fileList: TempFile[]): void;
}>();

const props = withDefaults(
  defineProps<{
    accept?: string;
    icon?: string[];
    files?: TempFile | TempFile[] | null;
    placeholder?: string;
    multiple?: boolean;
    allowPhoto?: boolean;
    minimal?: boolean;
  }>(),
  {
    accept: 'image/jpeg,image/png,image/gif,image/webp,image/svg+xml,image/bmp,image/tiff,application/pdf',
    icon: () => ['far', 'cloud-arrow-up'],
    placeholder: 'Upload your file here',
    files: null,
    allowPhoto: true,
    minimal: false
  }
);

const model = defineModel<TempFile | TempFile[] | undefined>({ default: null });
const inputElement = useTemplateRef('input') as Ref<HTMLInputElement>;
const uploads = reactive<Record<string, TempFile>>({});

if (props.files !== null) {
  ((props.multiple ? props.files : [props.files]) as TempFile[]).forEach(
    (file: TempFile) => (uploads[file.name] = file)
  );
}

async function handleFileUploaderTypeSelect(selectedOption: FileUploaderInterface, close: () => void): Promise<void> {
  const { type } = selectedOption;
  const { FILES, PHOTO_ALBUMS, TAKE_PHOTO } = FILE_UPLOADER_OPTIONS;
  if (type === PHOTO_ALBUMS || type === FILES) {
    inputElement.value.click();
  } else if (type === TAKE_PHOTO) {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      direction: CameraDirection.Rear
      // saveToGallery: true
    });

    uploadedFiles([dataURItoFile(image.base64String as string, `${Date.now()}.${image.format}`)]);
  }
  close();
}

function handleImageUpload(event: Event): void {
  const target = event.target as HTMLInputElement;
  const files = target.files as FileList;
  if (files.length) {
    uploadedFiles(files);
  }
}

function uploadedFiles(files: FileList | File[]) {
  const form = new FormData();
  for (const file of files) {
    form.append('files[]', file);
    fakeProgress(file.name);
  }

  axios
    .postForm('file-upload', form)
    .then(({ data }) => {
      for (const [name, value] of Object.entries(data)) {
        uploads[name] = Object.assign({}, value as TempFile, { progress: 100 });
      }

      const filesData = Object.values(data) as TempFile[];
      emit('changed', props.multiple ? filesData : [filesData[0]]);
      model.value = props.multiple ? filesData : filesData[0];
    })
    .catch((error) => {
      for (const [name, value] of Object.entries(uploads)) {
        if (value.progress !== 100) {
          uploads[name].error = error.response.data.message ?? e('retryable-error');
        }
      }
    });
}

function fakeProgress(name: string) {
  if (uploads[name] === undefined) {
    uploads[name] = {
      name: name,
      path: '',
      type: '',
      size: 0,
      progress: 5
    };
    const interval = setInterval(() => {
      // We guess, upload will be done before this progress gets to 95 but if it didn't
      // we want to stop the progress at 95 that way user to assume it's done when it gets to 100
      if (
        (uploads[name] && (uploads[name].progress! += Math.floor(Math.random() * 10)) >= 90) ||
        uploads[name]?.error
      ) {
        clearInterval(interval);
      }
    }, 1000);
  }
}

function remove(name: string) {
  delete uploads[name];

  const filesArray = Object.values(uploads);
  emit('changed', props.multiple ? filesArray : [filesArray[0]]);
  model.value = props.multiple ? filesArray : filesArray.length > 0 ? filesArray[0] : undefined;
}
</script>

<style lang="scss" scoped>
:deep(svg.svg-inline--fa) path {
  color: inherit;
}
</style>
