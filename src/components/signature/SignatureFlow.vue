<template>
  <div class="w-full flex flex-col gap-5">
    <!-- Disclosure Modal -->
    <div
      v-if="showDisclosureModal"
      class="fixed inset-0 bg-gray-50 z-50 flex flex-col justify-center items-center p-5 overflow-auto"
    >
      <div class="max-w-4xl w-full mx-auto bg-white shadow-sm p-6 md:p-8 overflow-auto">
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-gray-800 mb-3">You're Almost There!</h1>
          <p class="text-sm text-gray-600 max-w-2xl">
            There are a few documents that need to be reviewed and signed before your profile is set up!
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-6 mb-8">
          <div class="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h2 class="text-base font-semibold text-primary-800 mb-3 flex items-center">
              <span class="mr-2">For Improov</span>
            </h2>
            <ul class="space-y-2">
              <li class="flex items-start">
                <span class="text-gray-700">Improov Platform Agreement</span>
              </li>
            </ul>
          </div>

          <div class="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h2 class="text-base font-semibold text-primary-800 mb-3 flex items-center">
              <span class="mr-2">For BT Realty & Associates</span>
            </h2>
            <ul class="space-y-2">
              <li class="flex items-start">
                <span class="text-sm text-gray-700">Residential Buyer/Tenant Representation Agreement Long Form</span>
              </li>
              <li class="flex items-start">
                <span class="text-sm text-gray-700">Wire Fraud Warning</span>
              </li>
              <li class="flex items-start">
                <span class="text-sm text-gray-700">Information About Property Insurance</span>
              </li>
              <li class="flex items-start">
                <span class="text-sm text-gray-700">Information About Brokerage Services</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="bg-blue-50 rounded-lg p-5 border border-blue-100 mb-8">
          <h3 class="text-sm font-semibold text-blue-800 mb-2">Important Disclosure</h3>
          <p class="text-sm text-blue-900 leading-relaxed">
            Improov Technologies, Inc. and BT Realty & Associates, LLC are independent and separate entities. Im'proov
            Technologies owns and operates the investor software platform and does not engage in real estate brokerage
            services. BT Realty & Associates, LLC is a Texas licensed real estate brokerage and is not affiliated with
            the operation or management of the Im'proov platform.
          </p>
        </div>

        <div class="flex justify-end gap-4">
          <Button @click="closeDisclosureModal" variant="primary" size="lg" class="w-full max-w-80"> Continue </Button>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div
      v-if="showConfirmationModal"
      class="fixed inset-0 bg-gray-50 z-50 flex flex-col justify-center items-center p-5 overflow-auto"
    >
      <div class="max-w-4xl w-full mx-auto bg-white shadow-sm p-6 md:p-8 overflow-auto">
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-gray-800 mb-3">Congratulations!</h1>
          <p class="text-sm text-gray-600 max-w-2xl">Your copies have been sent to your email.</p>
          <p class="text-sm text-gray-600 max-w-2xl mt-2">
            Please look for an email from <span class="text-primary-500 font-medium">noreply@improov.com</span>.
          </p>
        </div>

        <div class="mb-8">
          <h2 class="text-xl font-semibold text-primary-800 mb-3">One Last Step To Go!</h2>
        </div>

        <div class="bg-blue-50 rounded-lg p-5 border border-blue-100 mb-8">
          <h3 class="text-sm font-semibold text-blue-800 mb-2">Disclosure</h3>
          <p class="text-xs text-blue-900 leading-relaxed">
            Im'proov Technologies, Inc. and BT Realty & Associates, LLC are independent and separate entities. Im'proov
            Technologies owns and operates the investor software platform and does not engage in real estate brokerage
            services. BT Realty & Associates, LLC is a Texas licensed real estate brokerage and is not affiliated with
            the operation or management of the Im'proov platform.
          </p>
        </div>

        <div class="flex justify-end gap-4">
          <Button @click="handleConfirmationContinue" variant="primary" size="lg" class="w-full max-w-80">
            Continue
          </Button>
        </div>
      </div>
    </div>

    <div v-if="!showDisclosureModal && !showConfirmationModal" class="w-full flex flex-col gap-5">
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
              ref="signature-viewer-container"
              :confirm-text="activeContractIndex === contracts.length - 1 ? 'Continue' : 'Next Document'"
              :src="contracts[activeContractIndex].url"
              :refresh-token="contracts[activeContractIndex].updated_at"
              @on:cancel="emit('on:edit')"
              @on:confirm="handleConfirm"
              :is-signable="contract.require_sign"
              :signature-position="
                contract.signature_placements?.filter((p) => p.type === 'signature' && p.name === 'user')
              "
              :initials-position="
                contract.signature_placements?.filter((p) => p.type === 'initials' && p.name === 'user')
              "
              :signature-val="profile.signatureWithNoTimeStamp || undefined"
              :initials-val="profile.initialsWithNoTimeStamp || undefined"
              @on:open-signature-modal="openSignatureModal"
              @on:open-initials-modal="openInitialsModal"
              @on:initials-updated="handleInitialsUpdate"
              show-timestamp
              :name="props.name"
            />
          </template>
        </div>
      </template>
    </div>
  </div>

  <SignaturePad
    modal-class="sm:!w-[768px] mx-auto"
    ref="signatureEl"
    type="signature"
    title="Signature Modal"
    @on:confirm="sign"
    :name="props.name"
    :show-timestamp="true"
  />

  <SignaturePad
    modal-class="sm:!w-[408px] mx-auto"
    ref="initialsEl"
    type="initials"
    title="Initials Modal"
    @on:confirm="signInitials"
    :name="props.name"
    :show-timestamp="true"
  />
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import SignaturePad from '@/components/signature/SignaturePad.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import { useAuthStore } from '@/stores/auth.ts';
import type { IContractTemplate, ISignaturePlacement } from '@/models/contractTemplate.ts';
import SignablePdfViewer from './SignablePdfViewer.vue';
import Button from '@/components/Form/Button.vue';

const emit = defineEmits<{ (e: 'on:next'): void; (e: 'on:edit'): void }>();

const props = defineProps<{
  name: string;
}>();

localStorage.removeItem('userInitials');

// New ref for disclosure modal
const showDisclosureModal = ref<boolean>(true);
const showConfirmationModal = ref<boolean>(false);

const closeDisclosureModal = () => {
  showDisclosureModal.value = false;
};

const handleConfirmationContinue = () => {
  showConfirmationModal.value = false;
  emit('on:next');
};

interface IContract {
  name: string;
  url: string;
  require_sign: boolean;
  updated_at: number;
  signature_placements: ISignaturePlacement[] | null;
}

const contracts = ref<IContract[]>([]);
const activeContractIndex = ref<number>(0);
const store = useAuthStore();
const profile = store.profile as UserResponseInterface;
const signatureEl = ref<typeof SignaturePad>(SignaturePad);
const signatureCallback = ref<((signature: string) => void) | null>(null);

const initialsEl = ref<typeof SignaturePad>(SignaturePad);
const initialsCallback = ref<((initials: string) => void) | null>(null);

axios
  .get(`contract-templates?role=${profile.role}&domain_id=${profile.domain_id}`)
  .then(async ({ data }: { data: IContractTemplate[] }) => {
    if (!data || data.length === 0) {
      return;
    }
    fetchContractTemplates(data);
  })
  .catch((error) => {
    console.error('Error fetching contract templates:', error);
  });

async function fetchContractTemplates(templates: IContractTemplate[]): Promise<void> {
  const time = Date.now();
  for (const [index, template] of templates.entries()) {
    const { name, signature_placements } = template;
    const { data } = await axios.post(`user/contract-preview/${encodeURIComponent(name)}`, profile);

    contracts.value[index] = {
      name,
      url: data,
      updated_at: time,
      require_sign: signature_placements !== null,
      signature_placements
    };
  }
}

function handleConfirm() {
  if (!profile.signature) {
    alert('Please sign this document to continue.');
    return;
  }

  if (contracts.value.length === activeContractIndex.value + 1) {
    showConfirmationModal.value = true;
  } else {
    activeContractIndex.value += 1;
  }
}

function openSignatureModal(callback: (signature: string) => void) {
  signatureCallback.value = callback;
  signatureEl.value.openModal();
}

function openInitialsModal(callback: (initial: string) => void) {
  initialsCallback.value = callback;
  initialsEl.value.openModal();
}

async function sign(data: { signature: string; signatureWithNoTimeStamp?: string }) {
  store.setSignature(data.signature);
  if (data.signatureWithNoTimeStamp) {
    store.setSignatureWithNoTimeStamp(data.signatureWithNoTimeStamp);
  }

  // Call the callback if it exists
  if (signatureCallback.value) {
    signatureCallback.value(data.signatureWithNoTimeStamp || data.signature);
    signatureCallback.value = null;
  }
  // handleConfirm();
}

async function signInitials(data: { initial: string; initialWithNoTimeStamp?: string }) {
  store.setInitial(data.initial);
  if (data.initialWithNoTimeStamp) {
    store.setInitialWithNoTimeStamp(data.initialWithNoTimeStamp);
  }
  // Call the callback if it exists
  if (initialsCallback.value) {
    initialsCallback.value(data.initialWithNoTimeStamp || data.initial);
    initialsCallback.value = null;
  }
}

function handleInitialsUpdate(newInitials: string) {
  if (profile && profile.initialsWithNoTimeStamp !== newInitials) {
    store.setInitialWithNoTimeStamp(newInitials);
  }
}
</script>
