<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden mb-5 max-w-xl">
    <div class="relative">
      <img
        :src="propertyData.image"
        alt="Property"
        class="w-full h-48 sm:h-72 lg:h-80 object-cover cursor-pointer"
        @click="openGallery"
      />
      <div
        class="absolute bottom-2.5 right-2.5 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center space-x-1"
      >
        <FontAwesomeIcon icon="fa-light fa-image" class="w-3 h-3" />
        <span class="text-xs">{{ propertyData.photoCount }} Photos</span>
      </div>
    </div>

    <div class="p-3.5">
      <div class="flex items-start space-x-1.5 mb-3">
        <FontAwesomeIcon icon="fa-solid fa-location-dot" class="w-3.5 h-3.5 text-primary-500 mt-0.5" />
        <span class="text-xs text-gray-700">{{ propertyData.address }}</span>
      </div>

      <div class="flex flex-wrap items-center text-xs text-gray-600 mb-4 space-x-2">
        <span
          ><span class="font-semibold text-black">{{ propertyData.beds }}</span> Beds</span
        >
        <span class="text-gray-400">•</span>
        <span
          ><span class="font-semibold text-black">{{ propertyData.baths }}</span> Baths</span
        >
        <span class="text-gray-400">•</span>
        <span
          ><span class="font-semibold text-black">{{ propertyData.sqft }}</span> Sqft</span
        >
        <span class="text-gray-400">•</span>
        <span
          ><span class="font-semibold text-black">{{ propertyData.yearBuilt }}</span> Year Built</span
        >
      </div>

      <template v-if="role === 'operator'">
        <div class="mb-5">
          <h3 class="text-sm font-semibold text-black mb-2.5">About this investment</h3>
          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Target Appraisal Value</span>
              <span class="text-xs font-medium text-black"
                >${{ propertyData.targetAppraisal.toLocaleString() }}.00</span
              >
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Purchase Price</span>
              <span class="text-xs font-medium text-black">${{ propertyData.purchasePrice.toLocaleString() }}.00</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Target Repair Budget</span>
              <span class="text-xs font-medium text-black">${{ propertyData.repairBudget.toLocaleString() }}.00</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Potential Target Operator Profit</span>
              <span class="text-xs font-medium text-black">${{ propertyData.operatorProfit.toLocaleString() }}.00</span>
            </div>
          </div>
        </div>

        <div class="mb-5">
          <h3 class="text-sm font-semibold text-black mb-2.5">Important dates</h3>
          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Option Period</span>
              <span class="text-xs font-medium text-black">{{ propertyData.optionPeriod }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-600">Closing date:</span>
              <span class="text-xs font-medium text-black">{{ propertyData.closingDate }}</span>
            </div>
          </div>
        </div>
      </template>

      <template v-if="role === 'contractor'">
        <div class="space-y-2 my-5">
          <div class="flex justify-between items-center">
            <span class="text-xs text-gray-600">Contract Price</span>
            <span class="text-xs font-medium text-black">${{ propertyData.targetAppraisal.toLocaleString() }}.00</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-xs text-gray-600">Job Start Date</span>
            <span class="text-xs font-medium text-black">${{ propertyData.purchasePrice.toLocaleString() }}.00</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-xs text-gray-600">Job End Date</span>
            <span class="text-xs font-medium text-black">${{ propertyData.repairBudget.toLocaleString() }}.00</span>
          </div>
        </div>
      </template>

      <div class="flex space-x-1">
        <Button primary size="md" class="flex-1 !py-2 text-xxs !md:text-xs" @click="handleAction('sow')">
          Scopes of Work
        </Button>
        <Button
          v-if="role === 'operator'"
          transparent
          size="md"
          class="flex-1 !py-2 text-xxs !md:text-xs"
          @click="handleAction('comps')"
        >
          Comps
        </Button>
        <Button
          v-if="role === 'contractor'"
          transparent
          size="md"
          class="flex-1 !py-2 text-xxs !md:text-xs"
          @click="handleAction('contacts')"
        >
          Contacts
        </Button>
      </div>
    </div>
  </div>

  <Modal :show="showGallery" title="Property Photos" @on:close="closeGallery" modal-class="max-w-6xl">
    <Gallery :images="[propertyData.image]" />
  </Modal>

  <SignatureModal
    modal-class="max-w-4xl mx-auto"
    ref="signature"
    type="signature"
    title="Adopt your signature to accept the contract"
    @on:confirm="handleSignature"
  />

  <Modal
    no-gutters
    :show="showScopesModal"
    @on:close="closeScopesModal"
    modal-class="max-w-4xl mx-auto"
    :is-closable="false"
  >
    <div class="bg-white rounded-lg overflow-hidden">
      <div class="relative p-4 border-b border-gray-200">
        <button
          @click="closeScopesModal"
          class="absolute left-4 top-4 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center"
        >
          <FontAwesomeIcon icon="fa-light fa-xmark" class="w-4 h-4 text-primary-500" />
        </button>
        <div class="pl-12 text-left">
          <h2 class="text-lg font-bold text-black">Scope of Work - Demolition</h2>
          <p class="text-sm text-gray-500 mt-1">Contract Price $4,200.00</p>
          <p class="text-sm text-gray-500">25 March 2024 - 05 May 2024</p>
        </div>
      </div>

      <div class="max-h-96 overflow-y-auto p-4">
        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-bold text-black mb-2">Master Bathroom</h3>
            <div class="space-y-2 text-xs text-gray-700">
              <p>Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-black mb-2">Bedroom A</h3>
            <div class="space-y-2 text-xs text-gray-700">
              <p>Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-black mb-2">Bedroom A</h3>
            <div class="space-y-2 text-xs text-gray-700">
              <p>Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-black mb-2">Bedroom A</h3>
            <div class="space-y-2 text-xs text-gray-700">
              <p>Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="p-4 border-t border-gray-200">
        <div class="flex space-x-3">
          <Button
            transparent
            size="md"
            class="flex-1 !py-3 text-sm border border-red-500 text-red-500 hover:bg-red-50"
            @click="handleNotInterested"
          >
            Not Interested
          </Button>
          <Button primary size="md" class="flex-1 !py-3 text-sm" @click="handleSignContract"> Sign Contract </Button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script lang="ts" setup>
import { type Ref, ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import { useRouter } from 'vue-router';
import SignatureModal from '@/components/signature/SignatureModal.vue';

const signature = ref() as Ref<{ openModal: () => void }>;

type PropertyData = {
  image: string;
  photoCount: number;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  targetAppraisal: number;
  purchasePrice: number;
  repairBudget: number;
  operatorProfit: number;
  optionPeriod: string;
  closingDate: string;
  in_progress: boolean;
};

const router = useRouter();
const showGallery = ref(false);
const showScopesModal = ref(false);

const props = defineProps<{
  propertyData: PropertyData;
  role: string;
}>();

const openGallery = () => {
  showGallery.value = true;
};

const closeGallery = () => {
  showGallery.value = false;
};

const handleAction = (action: string) => {
  if (action === 'sow') {
    if (props.role === 'contractor') {
      if (props.propertyData.in_progress) {
        router.push('/construction/1/scope-of-work');
      } else {
        showScopesModal.value = true;
      }
    } else {
      router.push('/construction/1/scope-of-work');
    }
  } else if (action === 'comps') {
    router.push('/construction/1/comps');
  } else if (action === 'contacts') {
    router.push('/construction/1/contacts');
  }
};

const handleSignature = () => {
  console.log('signature');
};

const closeScopesModal = () => {
  showScopesModal.value = false;
};

const handleNotInterested = () => {
  console.log('Not Interested');
  closeScopesModal();
};

const handleSignContract = () => {
  console.log('Sign Contract');
  signature.value.openModal();
  closeScopesModal();
};
</script>
