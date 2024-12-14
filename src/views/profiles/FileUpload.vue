<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium">
        The files will help us speed up the process to set up your direct deposit and background check.
      </h1>
    </div>

    <div class="font-tundora text-lg font-medium mb-6" v-if="uploadedFiles > 0">
      Uploaded Files ({{ uploadedFiles }})
    </div>

    <FileUploader
      v-model="bankStatement"
      :icon="['far', 'cloud-arrow-up']"
      placeholder="Upload your bank statement here"
    />
    <div class="mb-6" />
    <FileUploader
      v-model="drivingLicense"
      :icon="['fal', 'id-card']"
      placeholder="Upload your driver license here"
      failed
    />
  </div>

  <div class="mt-10 pb-5">
    <Button class="w-full">Done</Button>
    <Button class="w-full mt-5" is-outline>Skip for now</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from '@/components/Form/Button.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';

import type { TProfilePage } from '@/models/generic';

import { ref, inject, computed } from 'vue';
const bankStatement = ref<File | null>(null);
const drivingLicense = ref<File | null>(null);
const setPageDetail = inject('setPageDetail') as TProfilePage;

const uploadedFiles = computed(() => {
  let count = 0;
  if (bankStatement.value !== null) {
    count += 1;
  }
  if (drivingLicense.value !== null) {
    count += 1;
  }
  return count;
});

setPageDetail('Almost done! Upload your files(2/2)', 100, 'banks');
</script>
