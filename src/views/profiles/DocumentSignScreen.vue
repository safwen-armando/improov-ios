<template>
  <div class="w-full flex flex-col gap-5">
    <h1 class="text-base-300 font-medium text-sm sm:text-base">
      {{
        profile.role === 'contractor'
        ? 'Make sure the following information is correct. If you need to make changes, click the edit button.'
        : 'By signing below, you agree to the terms and conditions of the platform agreement.'
      }}
    </h1>
    <template v-if="contracts.length === 0">
      <div class="w-full h-full min-h-[30vh] flex justify-center items-center">
        <Loading />
      </div>
    </template>
    <template v-else>
      <div :key="activeContractIndex" class="w-full h-full relative">
        <template v-for="(contract, i) in [contracts[activeContractIndex]]" :key="i">
          <PdfViewer
            cancel-text="Edit"
            :busy-on-confirm="false"
            :confirm-text="contract.require_sign ? 'Sign &amp; Continue' : 'Continue'"
            :src="contracts[activeContractIndex].url"
            @on:cancel="emit('on:edit')"
            @on:confirm="handleConfirm"
          />
        </template>
      </div>
    </template>
  </div>

  <SignatureModal ref="signatureEl" type="signature" title="Signature Modal" @on:confirm="sign" />
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import SignatureModal from '@/components/signature/SignatureModal.vue';
import PdfViewer from '@/components/PdfViewer.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import { useAuthStore } from '@/stores/auth.ts';
import type { IContractTemplate } from '@/models/contractTemplate.ts';

const emit = defineEmits<{ (e: 'on:next'): void; (e: 'on:edit'): void }>();

interface IContract {
  name: string;
  url: string;
  require_sign: boolean;
}

const contracts           = ref<IContract[]>([]);
const activeContractIndex = ref<number>(0);
const store               = useAuthStore();
const profile             = store.profile as UserResponseInterface;
const signatureEl         = ref<typeof SignatureModal>(SignatureModal);


axios.get(`contract-templates?role=${profile.role}&domain_id=${profile.domain_id}`)
     .then(async ({ data }: { data: IContractTemplate[] }) => {
       for (const { name, signature_placements } of data) {
         axios.post(`user/contract-preview/${encodeURIComponent(name)}`, profile).then(response => {
           contracts.value.push({ name, url: response.data, require_sign: signature_placements !== null });
         });
       }
     });

function handleConfirm() {
  const contract = contracts.value[activeContractIndex.value];
  if (contract.require_sign && !profile.signature) {
    signatureEl.value.openModal();
    return;
  }

  if (contracts.value.length === activeContractIndex.value + 1) {
    emit('on:next');
  } else {
    activeContractIndex.value += 1;
  }
}

async function sign(data: { initial: string; signature: string }) {
  store.setSignature(data.signature, data.initial);
  handleConfirm();
}
</script>
