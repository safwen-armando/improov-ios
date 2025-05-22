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
          <SignablePdfViewer
            cancel-text="Edit"
            :busy-on-confirm="false"
            :confirm-text="activeContractIndex === contracts.length - 1 ? 'Continue' : 'Next Document'"
            :src="contracts[activeContractIndex].url"
            @on:cancel="emit('on:edit')"
            @on:confirm="handleConfirm"
            :is-signable="contract.require_sign"
            :signature-position="
              contract.signature_placements &&
              contract.signature_placements.filter((placement) => placement.type === 'user')
            "
            :signature-val="profile.signature || undefined"
            @on:open-signature-modal="openSignatureModal"
          />
        </template>
      </div>
    </template>
  </div>

  <SignatureModal
    modal-class="!w-[768px] mx-auto"
    ref="signatureEl"
    type="signature"
    title="Signature Modal"
    @on:confirm="sign"
    :name="props.name"
    :show-timestamp="true"
  />
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import SignatureModal from '@/components/signature/SignatureModal.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import { useAuthStore } from '@/stores/auth.ts';
import type { IContractTemplate } from '@/models/contractTemplate.ts';
import SignablePdfViewer from './SignablePdfViewer.vue';

const emit = defineEmits<{ (e: 'on:next'): void; (e: 'on:edit'): void }>();

const props = defineProps<{
  name: string;
}>();

interface IContract {
  name: string;
  url: string;
  require_sign: boolean;
  signature_placements: {
    x: number;
    y: number;
    width: number;
    height: number;
    type: string;
    page: number;
  }[];
}

const contracts = ref<IContract[]>([]);
const activeContractIndex = ref<number>(0);
const store = useAuthStore();
const profile = store.profile as UserResponseInterface;
const signatureEl = ref<typeof SignatureModal>(SignatureModal);
const signatureCallback = ref<((signature: string) => void) | null>(null);

axios
  .get(`contract-templates?role=${profile.role}&domain_id=${profile.domain_id}`)
  .then(async ({ data }: { data: IContractTemplate[] }) => {
    if (!data || data.length === 0) {
      return;
    }
    const documentOrder = [
      'Platform Agreement',
      'Long Form',
      'Wire Fraud Warning',
      'Property Insurance',
      'Brokerage Service'
    ];

    const sortedTemplates = data.sort((a, b) => {
      const indexA = documentOrder.indexOf(a.name);
      const indexB = documentOrder.indexOf(b.name);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      return a.name.localeCompare(b.name);
    });

    const contractPromises = sortedTemplates.map((template) => {
      const { name, signature_placements } = template;
      return axios
        .post(`user/contract-preview/${encodeURIComponent(name)}`, profile)
        .then((response) => ({
          name,
          url: response.data,
          require_sign: signature_placements !== null,
          signature_placements
        }))
    });

    const fetchedContracts = await Promise.all(contractPromises);
    contracts.value = fetchedContracts.filter(Boolean);
  })
  .catch((error) => {
    console.error('Error fetching contract templates:', error);
  });

function handleConfirm() {
  if (!profile.signature) {
    alert('Please sign this document to continue.');
    return;
  }

  if (contracts.value.length === activeContractIndex.value + 1) {
    emit('on:next');
  } else {
    activeContractIndex.value += 1;
  }
}

function openSignatureModal(callback: (signature: string) => void) {
  signatureCallback.value = callback;
  signatureEl.value.openModal();
}

async function sign(data: { initial: string; signature: string; signatureWithNoTimeStamp?: string }) {
  store.setSignature(data.signature, data.initial);
  if (data.signatureWithNoTimeStamp) {
    store.setSignatureWithNoTimeStamp(data.signatureWithNoTimeStamp);
  }
  // Call the callback if it exists
  if (signatureCallback.value) {
    signatureCallback.value(data.signature);
    signatureCallback.value = null;
  }
  // handleConfirm();
}
</script>
