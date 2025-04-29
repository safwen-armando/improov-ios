<template>
  <div class="h-screen">
    <div v-if="isWebView()" class="bg-white h-12 px-6 sm:px-10 text-left border-b flex items-center mb-10">
      <router-link to="/" class="flex items-center">
        <Logo size="30" />
      </router-link>
    </div>
    <template v-if="isNativeView()">
      <div v-if="activeMeta" class="header text-center py-3 sm:py-10">
        <Logo size="40" />
      </div>
    </template>
    <div class="px-3 sm:px-10 mb-5 max-w-5xl mx-auto">
      <div v-if="activeMeta" class="profile-header mt-3 sm:mt-0">
        <ProgressBar :pad="1" max="100" :value="activeMeta.progress" />

        <div class="flex justify mb-6 pt-4 sm:pt-9 items-center gap-3 sm:gap-4">
          <span @click="backClick" class="cursor-pointer">
            <FontAwesomeIcon icon="fa-solid fa-chevron-left" class="text-primary-800 sm:size-6" />
          </span>
          <div class="sm:text-xl text-black font-bold sm:-mt-2">
            {{ typeof activeMeta.title === 'function' ? activeMeta.title() : activeMeta.title }}
          </div>
        </div>
      </div>
      <div class="flex flex-col justify-between h-[calc(100vh-250px)] sm:h-[calc(100vh-300px)] text-sm sm:text-base">
        <Role v-if="pageIndex === 0" @on:next="onNext" />
        <Address v-else-if="pageIndex === 5" @on:next="onNext" />
        <DocumentSignScreen v-else-if="pageIndex === 7" @on:next="onNext" @on:edit="backClick" />
        <ReviewScreen v-else-if="pageIndex === 8" @on:next="onNext" @on:edit="backClick" />
        <ProfileComplete v-else-if="pageIndex === 10" @on:next="onNext" />
        <template v-if="profile.role === 'operator'">
          <Company v-if="pageIndex === 1" @on:next="onNext" />
          <PersonalInfo v-else-if="pageIndex === 2" @on:next="onNext" />
          <Experience v-else-if="pageIndex === 3" @on:next="onNext" />
          <InvestmentRange v-else-if="pageIndex === 6" @on:next="onNext" />
          <OperatorDocuments v-else-if="pageIndex === 9" @on:next="onNext" />
<!--          <DocumentPreview v-else-if="pageIndex === 10" @on:next="onNext" @on:edit="backClick" document-name="protect_your_family_from_lead" />-->
<!--          <DocumentPreview v-else-if="pageIndex === 11" @on:next="onNext" @on:edit="backClick" document-name="long_form" />-->
<!--          <DocumentPreview v-else-if="pageIndex === 12" @on:next="onNext" @on:edit="backClick" document-name="wire_fraud_warning" />-->
        </template>
        <template v-else-if="profile.role === 'contractor'">
          <Trade v-if="pageIndex === 1" @on:next="onNext" />
          <EmployeeScreen v-else-if="pageIndex === 2" @on:next="onNext" />
          <template v-else-if="pageIndex === 3">
            <PersonalInfo v-if="profile.business?.name === null" @on:next="onNext" />
            <Company v-else @on:next="onNext" />
          </template>
          <template v-else-if="pageIndex === 4">
            <BusinessType v-if="profile.business?.name" @on:next="onNext" />
            <Address v-else @on:next="onNext" />
          </template>
          <BankSetup v-else-if="pageIndex === 6" @on:next="onNext" />
          <BankAddress v-else-if="pageIndex === 7" @on:next="onNext" />
        </template>
      </div>
    </div>
  </div>
  <!--   <pre class="w-full overflow-hidden mt-80">{{ profile }}</pre>-->
</template>
<script setup lang="ts">
import Role from '@/views/profiles/Role.vue';
import { useAuthStore } from '@/stores/auth';
import ProgressBar from '@/components/ProgressBar.vue';
import Logo from '@/components/Logo.vue';
import { computed, inject, ref } from 'vue';
import Company from '@/views/profiles/Company.vue';
import PersonalInfo from '@/views/profiles/PersonalInfo.vue';
import Experience from '@/views/profiles/Experience.vue';
import ProfileComplete from '@/views/profiles/ProfileComplete.vue';
import { useRouter } from 'vue-router';
import Trade from '@/views/profiles/Trade.vue';
import EmployeeScreen from '@/views/profiles/EmployeeScreen.vue';
import Address from '@/views/profiles/Address.vue';
import axios from 'axios';
import { useDeviceDetection } from '@/utils/deviceDetection';
const { isNativeView, isWebView } = useDeviceDetection();

import DocumentSignScreen from '@/views/profiles/DocumentSignScreen.vue';
import { onMounted } from 'vue';
import BusinessType from '../profiles/BusinessType.vue';
import type { UserResponseInterface } from '@/models/user.ts';
import InvestmentRange from '@/views/profiles/InvestmentRange.vue';
import ReviewScreen from '@/views/profiles/ReviewScreen.vue';
import OperatorDocuments from '@/views/profiles/OperatorDocuments.vue';
import BankSetup from '@/views/profiles/BankSetup.vue';
import BankAddress from '@/views/profiles/BankAddress.vue';
import DocumentPreview from '@/views/profiles/DocumentPreview.vue';
const pageMeta: {
  index: number;
  role: string | null;
  title: string | (() => string);
  progress: number;
}[] = [
  { index: 0, role: null, title: 'Tell us a little bit about yourself', progress: 15 },

  { index: 1, role: 'operator', title: "Let's finish setting up your profile", progress: 30 },
  { index: 2, role: 'operator', title: 'Just a few more things', progress: 45 },
  { index: 3, role: 'operator', title: "Let's hear about your experience", progress: 60 },
  {
    index: 4,
    role: 'contractor',
    title: 'Tell us more about your business',
    progress: 65
  },
  { index: 5, role: null, title: "Let's Get Local", progress: 75 },
  { index: 6, role: null, title: 'Investment Range', progress: 80 },
  { index: 7, role: null, title: 'Preparing contract', progress: 85 },
  { index: 8, role: 'operator', title: 'Please review the platform agreement.', progress: 90 },
  { index: 8, role: null, title: 'Review your ACH and W9 details before signing', progress: 90 },
  { index: 9, role: 'operator', title: 'Upload Operator Documents', progress: 100 },

  { index: 1, role: 'contractor', title: 'Which area are you specialized in?', progress: 30 },
  { index: 2, role: 'contractor', title: 'Please select one of the below', progress: 45 },
  { index: 3, role: 'contractor', title: dynamicMetaTitle, progress: 60 }
];

const processing = ref<boolean>(false);
const store = useAuthStore();
const profile = store.profile as UserResponseInterface;

onMounted(() => {
  if (!profile.user) {
    router.push({ name: 'register' });
  }
});

const router = useRouter();
const clearError = inject('alert') as () => void;
const pageIndex = ref<number>(0);
const activeMeta = computed(() =>
  pageMeta.find((m) => m.index === pageIndex.value && (m.role === null || m.role === profile.role))
);

function dynamicMetaTitle(): string {
  return profile.business?.name === null ? 'Just a few more things' : "Let's finish setting up your profile";
}

function base64ToFile(base64: string, filename: string, mimeType: string): File {
  const arr = base64.split(',');
  const mime = mimeType || arr[0].match(/:(.*?);/)?.[1] || 'image/png';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime });
}

function onNext(): void {
  clearError();
  if (processing.value) return;

  window.scrollTo(0, 0);

  if (pageIndex.value === 3 && profile.role === 'operator') {
    pageIndex.value += 2;
    return;
  }

  if (pageIndex.value === 4) {
    if (profile.business?.name === null) {
      pageIndex.value += 2;
      return;
    }
  }
  if (pageIndex.value === 9) {
    const formData = new FormData();

    // // Append primitives and objects as JSON strings
    formData.append('user[first_name]', profile.user.first_name);
    formData.append('user[password]', profile.user.password);
    formData.append('user[last_name]', profile.user.last_name);
    formData.append('user[email]', profile.user.email);
    formData.append('user[phone]', profile.user.phone || ''); // Handle optional fields
    formData.append('user[date_of_birth]', profile.user.date_of_birth || '');
    formData.append('user[ssn]', profile.user.ssn || '');
    formData.append('user[credit_score]', profile.user.credit_score || '');



    // formData.append('experience[years]', profile.experience?.years);
    // formData.append('experience[total_flips_done]', profile.experience?.total_flips_done);
    // formData.append('experience[rental_currently_owned]', profile.experience?.rental_currently_owned);
    // formData.append('experience[rental_owned_for_past_ten_year]', profile.experience?.rental_owned_for_past_ten_year);
    //
    // // Append business fields individually
    formData.append('business[name]', profile.business?.name);
    formData.append('business[license_number]', profile.business?.license_number);
    formData.append('business[EIN]', profile.business?.EIN);
    formData.append('business[role]', profile.business?.role);
    formData.append('business[business_type]', profile.business?.business_type);
    formData.append('business[llc_tax_class]', profile.business?.llc_tax_class);

    formData.append('home_address[street_address]', profile.home_address?.street_address);
    formData.append('home_address[route]', profile.home_address?.route);
    formData.append('home_address[route_type]', profile.home_address?.route_type);
    formData.append('home_address[locality]', profile.home_address?.locality);
    formData.append('home_address[state_id]', profile.home_address?.state_id);
    formData.append('home_address[zip]', profile.home_address?.zip);


    formData.append('mailing_address.street_address', profile.mailing_address?.street_address);
    formData.append('mailing_address.route', profile.mailing_address?.route);
    formData.append('mailing_address.route_type', profile.mailing_address?.route_type);
    formData.append('mailing_address.locality', profile.mailing_address?.locality);
    formData.append('mailing_address.state_id', profile.mailing_address?.state_id);
    formData.append('mailing_address.zip', profile.mailing_address?.zip);
    // formData.append('bank_address', JSON.stringify(profile.bank_address));
    formData.append('investment_range', profile.investment_range || '');
    formData.append('role', profile.role || '');
    const signatureFile = base64ToFile(profile.signature, 'signature.png', 'image/png');
    console.log('Signature file created:', signatureFile);
    formData.append('signature', signatureFile);

    // Append contract paths (if array of strings)
    profile.contract_paths.forEach((path, index) => {
      formData.append(`contract_paths[${index}]`, path);
    });

    // Append files
      formData.append('proof_of_fund', profile.proof_of_fund);
      formData.append('certificate_of_formation', profile.certificate_of_formation);
      formData.append('operating_agreement', profile.operating_agreement);

    processing.value = true;
    for (const pair of formData.entries()) {
      console.log(pair[0]+ ':', pair[1]);
    }

    axios
      .postForm('/auth/register', formData)
      .then(({ data }) => store.login(data))
      .catch(() => (processing.value = false));
  }


  pageIndex.value += 1;
}

function backClick(): void {
  window.scrollTo(0, 0);
  if (pageIndex.value === 0) {
    router.push({ name: 'register' });
  } else if (pageIndex.value === 5 && profile.role === 'operator') {
    pageIndex.value -= 2;
  } else {
    pageIndex.value -= 1;
  }
}
</script>
<style scoped></style>
