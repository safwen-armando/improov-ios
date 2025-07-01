<template>
  <div v-if="accepts === null" class="w-full h-full min-h-[30vh] flex justify-center items-center">
    <Loading />
  </div>
  <FileUpload
    v-else
    @changed="setFileUpload"
    :accepts="accepts"
    :files="store.profile.uploads as Record<string, TempFile[]>"
    @on:next="$emit('on:next')"
    :busy="busy"
  />
</template>

<script lang="ts" setup>
import FileUpload from '@/views/profiles/FileUpload.vue';
import type { TempFile } from '@/models/file.ts';
import { useAuthStore } from '@/stores/auth.ts';
import axios from 'axios';
import { ref } from 'vue';
import Loading from '@/components/Loading.vue';

defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const accepts = ref<{ name: string }[]>([]);

defineProps<{
  busy?: boolean;
}>();

axios
  .get(`contract-templates?upload_stage=post-register&role=${store.profile.role}&domain_id=${store.profile.domain_id}`)
  .then(({ data }) => (accepts.value = data.map(({ name }: { name: string }) => ({ name }))));

function setFileUpload(fileList: TempFile[], name: string): void {
  store.setUpload(name, fileList);
}
</script>
