<template>
  <div class="w-full flex flex-col gap-5">
    <h1 class="text-base-300 font-medium text-sm sm:text-base">
      {{
        profile.role === 'contractor'
          ? 'Make sure the following information is correct. If you need to make changes, click the edit button.'
          : 'By signing below, you agree to the terms and conditions of the platform agreement.'
      }}
    </h1>
    <template v-if="w9Document === null && achDocument === null && agreementDocument === null">
      <div class="w-full h-full min-h-[30vh] flex justify-center items-center">
        <Loading />
      </div>
    </template>
    <template v-else>
      <div class="w-full h-full overflow-auto flex flex-col gap-5 items-center justify-center relative">
        <template v-if="currentView === 'w9'">
          <PdfViewer cancel-text="Edit" :src="w9Document" @on:cancel="emit('on:edit')" @on:confirm="switchView" />
        </template>
        <template v-if="currentView === 'ach'">
          <PdfViewer
            cancel-text="Edit"
            confirm-text="Sign &amp; Submit"
            :src="achDocument"
            @on:cancel="emit('on:edit')"
            @on:confirm="signatureEl.openModal"
          />
        </template>
        <template v-if="currentView === 'platform-agreement'">
          <PdfViewer
            cancel-text="Cancel"
            confirm-text="Accept"
            :src="agreementDocument"
            @on:cancel="signatureEl.openModal"
            @on:confirm="emit('on:next')"
          />
        </template>
      </div>
    </template>
  </div>

  <SignatureModal ref="signatureEl" type="signature" title="Signature Modal" @on:confirm="sign" />
</template>
<script lang="ts" setup>
import { ref, type UnwrapNestedRefs } from 'vue';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import SignatureModal from '@/components/signature/SignatureModal.vue';
import PdfViewer from '@/components/PdfViewer.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import { useAuthStore } from '@/stores/auth.ts';

const achDocument = ref<string | null>(null);
const w9Document = ref<string | null>(null);
const agreementDocument = ref<string | null>(null);
const currentView = ref<'ach' | 'w9' | 'platform-agreement'>('w9');
const store = useAuthStore();
const profile = store.profile as UserResponseInterface;
const emit = defineEmits<{ (e: 'on:next'): void; (e: 'on:edit'): void }>();
const signatureEl = ref<typeof SignatureModal>(SignatureModal);
import { useRouter } from 'vue-router';
import { CalendarEvent, type IView } from '@/components/Calendar/types.ts';

const router = useRouter();
const props = defineProps<{
  documentName: string;
}>();
if (profile.role === 'operator') {
  axios
    .post('user/contract-preview/' + props.documentName, profile)
    .then(({ data }) => (agreementDocument.value = data))
    .catch((error) => {
      // Got here
      console.error(error);
    });
  currentView.value = 'platform-agreement';
} else {
  axios.post('user/contract-preview/w9?', profile).then(({ data }) => (w9Document.value = data));
  axios.post('user/contract-preview/ach', profile).then(({ data }) => (achDocument.value = data));
}

function switchView() {
  // scroll to top
  window.scrollTo(0, 0);
  if (profile.role === 'operator') {
    currentView.value = 'platform-agreement';
  } else {
    currentView.value = currentView.value === 'ach' ? 'w9' : 'ach';
  }
}

async function sign(data: { initial: string; signature: string }) {
  if (profile.role === 'operator') {
    store.setSignature(data.signature, [agreementDocument.value as string]);
  } else {
    store.setSignature(data.signature, [w9Document.value as string, achDocument.value as string]);
  }
  emit('on:next');
}
</script>
