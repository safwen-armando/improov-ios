<template>
  <div class="w-full flex flex-col gap-5">
    <h1 class="text-base-300 font-medium text-sm sm:text-base">
      Make sure the following information is correct. If you need to make changes, click the edit button.
    </h1>
    <div class="w-full h-full overflow-auto px-10 relative">
      <div v-if="loading" class="w-full h-full min-h-[30vh] flex justify-center items-center">
        <Loading />
      </div>
      <PdfViewer
        cancel-text="Edit"
        ref="pdf-viewer"
        show-all-pages
        @on:cancel="emit('on:edit')"
        @on:confirm="emit('on:next')"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import PdfViewer from '@/components/PdfViewer.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import type { IContractTemplate } from '@/models/contractTemplate.ts';
import { useAuthStore } from '@/stores/auth.ts';

const emit      = defineEmits<{ (e: 'on:next'): void; (e: 'on:edit'): void }>();
const store     = useAuthStore();
const loading   = ref<boolean>(true);
const profile   = store.profile as UserResponseInterface;
const pdfViewer = useTemplateRef('pdf-viewer');

axios.get(`contract-templates?role=${profile.role}&domain_id=${profile.domain_id}`)
     .then(async ({ data }: { data: IContractTemplate[] }) => {
       for (const { name } of data) {
         axios.post(`user/contract-preview/${encodeURIComponent(name)}`, profile).then(response => {
           pdfViewer.value.addNewSource(response.data);
           loading.value = false;
         });
       }
     });
</script>
