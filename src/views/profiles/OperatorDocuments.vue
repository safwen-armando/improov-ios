<template>
  <FileUpload @changed="setFileUpload" :accepts="accepts" :files="store.profile.uploads" @on:next="$emit('on:next')" />
</template>

<script lang="ts" setup>
import FileUpload from '@/views/profiles/FileUpload.vue';
import type { TempFile } from '@/models/file.ts';
import { useAuthStore } from '@/stores/auth.ts';

defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const accepts = [
  {name: 'proof-of-funds', multiple: true, label: 'Upload Proof of Funds / Pre-Approval Letter'},
  {name: 'certificate-of-formation', label: 'Upload Certificate of Formation'},
  {name: 'operating-agreement', label: 'Upload Operating Agreement' },
]
function setFileUpload(file: TempFile, name: string): void {
  store.setUpload(name, file);
}
</script>
