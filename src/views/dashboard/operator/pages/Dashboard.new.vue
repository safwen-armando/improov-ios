<template>
  <div class="flex md:flex-1 flex-col h-full px-3 sm:px-5 lg:px-10 space-y-3 md:space-y-5">
    <h1 class="text-lg">Welcome back, {{ store.user?.first_name || '' }} 👋</h1>

    <div v-if="propertyData">
      <div class="mb-3">
        <h2 class="font-semibold text-gray-800 text-lg">Property Offer</h2>
      </div>

      <div class="rounded-lg shadow-lg overflow-hidden mb-5 max-w-xl">
        <div class="relative">
          <img
            :src="propertyData.image[0]"
            alt="Property"
            class="w-full h-48 sm:h-72 lg:h-80 object-cover cursor-pointer"
            @click="() => toggleGallery(true)"
          />
          <!-- Photo Count Overlay -->
          <div
            class="absolute bottom-2.5 right-2.5 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center space-x-1"
          >
            <FontAwesomeIcon icon="fa-light fa-image" class="size-3" />
            <span class="text-xs">{{ propertyData.image.length }}Photos</span>
          </div>
        </div>

        <!-- Property Details -->
        <div class="p-3.5">
          <!-- Address -->
          <div class="flex items-start space-x-1.5 mb-3">
            <FontAwesomeIcon icon="fa-solid fa-location-dot" class="w-3.5 h-3.5 text-primary-500" />
            <span class="text-xs text-gray-700">{{ propertyData.address }}</span>
          </div>

          <!-- Property Stats -->
          <div class="flex flex-wrap items-center text-xs text-black mb-4 space-x-2">
            <span>
              <span class="font-semibold">
                {{ propertyData.beds }}
              </span>
              Beds
            </span>
            <span class="text-gray-400">•</span>
            <span>
              <span class="font-semibold text-black">{{ propertyData.baths }}</span>
              Baths
            </span>
            <span class="text-gray-400">•</span>
            <span>
              <span class="font-semibold text-black">{{ propertyData.sqft }}</span>
              Sqft
            </span>
            <span class="text-gray-400">•</span>
            <span>
              <span class="font-semibold text-black">{{ propertyData.yearBuilt }}</span>
              Year Built
            </span>
          </div>

          <!-- About this investment -->
          <div class="mb-5">
            <h3 class="text-sm font-semibold text-black mb-2.5">About this investment</h3>
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-xs text-gray-600">Target Appraisal Value</span>
                <span class="text-xs font-medium text-black">{{ formatCurrency(propertyData.targetAppraisal) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-xs text-gray-600">Purchase Price</span>
                <span class="text-xs font-medium text-black">{{ formatCurrency(propertyData.purchasePrice) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-xs text-gray-600">Target Repair Budget</span>
                <span class="text-xs font-medium text-black">{{ formatCurrency(propertyData.repairBudget) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-xs text-gray-600">Potential Target Operator Profit</span>
                <span class="text-xs font-medium text-black">{{ formatCurrency(propertyData.operatorProfit) }}</span>
              </div>
            </div>
          </div>

          <!-- Important dates -->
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

          <!-- Action Buttons -->
          <div class="flex space-x-1">
            <Button primary size="md" class="flex-1 !py-2 text-xxs !md:text-xs" @click="handleAction('sow')">
              Scopes of Work
            </Button>
            <Button transparent size="md" class="flex-1 !py-2 text-xxs !md:text-xs" @click="handleAction('comps')">
              Comps
            </Button>
            <Button transparent size="md" class="flex-1 !py-2 text-xxs !md:text-xs" @click="handleAction('contacts')">
              Contacts
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State Content -->
    <div v-else class="flex-1 flex flex-col items-center justify-center">
      <!-- Large placeholder area with IMPROOV logo watermark -->
      <div class="w-full max-w-xs mx-auto flex flex-col items-center justify-center mb-7">
        <!-- Watermark logo - much larger and more prominent -->
        <div class="opacity-10 mb-5">
          <svg class="w-24 h-32" viewBox="0 0 50 66" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M27.2152 66H42.4051C44.5032 66 46.2025 64.031 46.2025 61.6V37.4H48.1013C48.6048 37.4 49.0878 37.1682 49.4439 36.7556C49.7999 36.3431 50 35.7835 50 35.2C50.0002 34.8977 49.9466 34.5986 49.8426 34.3214C49.7386 34.0442 49.5864 33.7947 49.3955 33.5887L49.3658 33.5629C49.3242 33.5192 49.2809 33.4776 49.236 33.4383L46.2025 30.5637V22C46.2025 20.7856 45.3519 19.8 44.3038 19.8H42.4051C41.357 19.8 40.5063 20.7856 40.5063 22V25.1668L28.502 13.7887C28.1522 13.4119 27.6928 13.2017 27.2152 13.2V66ZM40.5063 41.8H32.9114V51.3333H40.5063V41.8Z"
              class="fill-gray-400"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M22.7848 -1.14441e-05H7.59495C5.49685 -1.14441e-05 3.79748 1.96899 3.79748 4.39999V28.6H1.89874C1.39517 28.6 0.912218 28.8318 0.556135 29.2444C0.200054 29.6569 1.14441e-05 30.2165 1.14441e-05 30.8C-0.000181198 31.1023 0.0533962 31.4014 0.157398 31.6786C0.2614 31.9558 0.413597 32.2053 0.60449 32.4113L0.634159 32.4371C0.675812 32.4808 0.719118 32.5224 0.763954 32.5617L3.79748 35.4363V44C3.79748 45.2144 4.64811 46.2 5.69621 46.2H7.59495C8.64305 46.2 9.49368 45.2144 9.49368 44V40.8332L21.498 52.2113C21.8478 52.5881 22.3072 52.7983 22.7848 52.8V-1.14441e-05ZM9.49368 24.2H17.0886V14.6667H9.49368V24.2Z"
              class="fill-gray-400"
            />
          </svg>
        </div>

        <!-- IMPROOV text watermark -->
        <div class="opacity-20 mb-7">
          <span class="text-2xl font-bold text-gray-400 tracking-wider">IMPROOV</span>
        </div>
      </div>

      <!-- Text content below -->
      <div class="text-center space-y-2">
        <!-- "Great Things Are Coming" text -->
        <p class="text-sm text-gray-400 font-normal">Great Things Are Coming</p>

        <!-- "No Property Offer" text -->
        <h2 class="text-base font-bold text-black">No Property Offer</h2>
      </div>
    </div>
  </div>

  <Modal :show="showGallery" title="Property Photos" @on:close="toggleGallery(false)" modal-class="max-w-6xl mx-auto">
    <Gallery :images="propertyData.image" />
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

import { useAuthStore } from '@/stores/auth';
import { useCurrencyFormatter } from '@/composables/useCurrencyFormatter.ts';

import Button from '@/components/Form/Button.vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';

const router = useRouter();
const store = useAuthStore();
const showGallery = ref(false);

const { formatCurrency } = useCurrencyFormatter();

const propertyData = ref({
  image: [
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  ],
  address: '364 Todds Lane, San Antonio, TX, 78213',
  beds: 3,
  baths: 3,
  sqft: 1250,
  yearBuilt: 2001,
  targetAppraisal: 430000,
  purchasePrice: 210000,
  repairBudget: 85000,
  operatorProfit: 85000,
  optionPeriod: '03/11/25 - 03/15/25',
  closingDate: '05/20/2024'
});

function handleAction(action: 'sow' | 'comps' | 'contacts') {
  switch (action) {
    case 'comps':
      router.push('/renovations/1/comps');
      break;
    case 'contacts':
      router.push('/renovations/1/contacts');
      break;
    case 'sow':
      router.push('/renovations/1/scope-of-work');
      break;
  }
}

function toggleGallery(value: boolean) {
  showGallery.value = value;
}
</script>
