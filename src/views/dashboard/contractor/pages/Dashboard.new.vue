<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-3 md:space-y-5 pb-10">
    <h1 class="text-lg font-normal text-black">Welcome back, {{ store.user?.first_name || '' }} 👋</h1>

    <div v-if="hasPropertyOffer" class="flex-1">
      <div class="mb-3">
        <h2 class="font-semibold text-gray-800 text-lg">Property Offer</h2>
      </div>

      <PropertyOfferOverview :propertyData="propertyData" role="contractor" />
    </div>

    <div v-if="hasFeedback">
      <router-link
        to="/construction/1/feedback"
        class="p-4 border border-primary-500 rounded-lg bg-primary-50/70 flex items-center justify-between max-w-xl"
      >
        <div class="space-y-1">
          <h2 class="font-semibold text-primary-800 text-lg">You have feedback</h2>
          <p class="text-primary-500 font-medium text-sm">1234 Address, Street B, San Antonio, TX 79332</p>
        </div>

        <FontAwesomeIcon icon="fa-solid fa-chevron-right" class="size-5 text-primary-500" />
      </router-link>
    </div>

    <div v-if="hasPermit || hasInspection" class="flex justify-start items-start gap-5 md:gap-10 flex-wrap">
      <div v-if="hasPermit">
        <Permit />
      </div>

      <div v-if="hasInspection">
        <Inspection />
      </div>
    </div>

    <div v-if="!hasPropertyOffer && !hasInspection" class="!mt-20 flex flex-col items-center justify-center">
      <div class="w-full max-w-xs mx-auto flex flex-col items-center justify-center mb-7">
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

        <div class="opacity-20 mb-7">
          <span class="text-2xl font-bold text-gray-400 tracking-wider">IMPROOV</span>
        </div>
      </div>

      <div class="text-center space-y-2">
        <p class="text-sm text-gray-400 font-normal">Great Things Are Coming</p>

        <h2 class="text-base font-bold text-black">No Property Offer</h2>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import PropertyOfferOverview from '../../components/property/PropertyOfferOverview.new.vue';
import Inspection from './construction/inspection/Inspection.vue';
import Permit from './construction/permit/Permit.vue';
import Feedback from './construction/feedback/Feedback.vue';

const store = useAuthStore();
const hasPropertyOffer = ref(true);
const hasInspection = ref(false);
const hasPermit = ref(false);
const hasFeedback = ref(true);

const propertyData = ref({
  image:
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  photoCount: 25,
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
  closingDate: '05/20/2024',
  start_date: '05/20/2024',
  end_date: '05/20/2024',
  in_progress: false
});
</script>
