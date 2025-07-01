<template>
  <div class="mb-auto space-y-6">
    <h1 class="text-base-300 font-medium">
      {{ title ?? 'Select & Upload Your Documents – We Support PDFs and Images' }}
      {{ busy }}
    </h1>

    <template v-for="file in accepts" :key="file.name">
      <Separator class="font-semibold mb-1">{{ file.label ?? file.name }}</Separator>
      <FileUploader
        :files="files === undefined ? null : files[file.name]"
        :multiple="file.multiple"
        :accept="file.extensions"
        :icon="['far', 'cloud-arrow-up']"
        :placeholder="`Click here to upload your ${file.name}`"
        @changed="(uploadedFiles) => $emit('changed', uploadedFiles, file.name)"
        class="!mt-1"
        :allow-photo="false"
      />
    </template>
  </div>
  <div class="py-5">
    <Button :loading="busy" size="lg" class="w-full" @click="$emit('on:next')" :disabled="disabled">Next</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from '@/components/Form/Button.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';
import { computed } from 'vue';
import Separator from '@/components/Separator.vue';
import type { TempFile } from '@/models/file.ts';
import { useAuthStore } from '@/stores/auth.ts';

defineEmits<{ (e: 'on:next'): void; (e: 'changed', fileList: TempFile[], name: string): void }>();
const props = defineProps<{
  title?: string;
  multiple?: boolean;
  files?: Record<string, TempFile | TempFile[]>;
  accepts: { name: string; extensions?: string; label?: string; optional?: boolean; multiple?: boolean }[];
  busy?: boolean;
}>();

const { profile } = useAuthStore();
const disabled = computed(() => props.accepts.some((f) => !f.optional && !profile.uploads?.[f.name]));
</script>
