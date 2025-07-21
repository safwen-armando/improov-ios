<template>
  <div class="min-h-screen bg-background">
    <!-- Sticky Header with Title and Save Button -->
    <div class="sticky -mt-5 md:-mt-10 top-0 z-40 bg-white">
      <div class="px-4 py-4 border-b border-gray-100">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl sm:text-2xl font-semibold text-gray-900">Profile Settings</h1>
            <p class="text-sm text-gray-600 mt-1">Manage your account information</p>
          </div>
          <Button :disabled="!hasChanges" :loading="saving" @click="saveProfile" size="md" primary class="shadow-sm">
            Save Changes
          </Button>
        </div>
      </div>

      <!-- Sticky Tab Navigation -->
      <div class="border-b border-gray-200 bg-white">
        <div class="px-4">
          <nav class="flex space-x-0 overflow-x-auto scrollbar-hide" aria-label="Profile Tabs" role="tablist">
            <button
              v-for="(label, key) in tabContent"
              :key="key"
              type="button"
              class="flex-shrink-0 px-4 py-3 text-sm font-medium border-b-4 transition-colors duration-200 whitespace-nowrap focus:outline-none"
              :class="{
                'text-primary-600 border-primary-600': activeTab === key,
                'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300': activeTab !== key
              }"
              @click="activeTab = key"
              role="tab"
            >
              {{ label }}
            </button>
          </nav>
        </div>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 pt-6 pb-20 sm:pb-6">
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <!-- Personal Information Tab -->
        <div v-show="activeTab === 'personal'" class="space-y-6">
          <!-- Personal Information Section -->
          <div>
            <div class="px-6 py-4 border-b border-gray-100">
              <h2 class="text-lg font-medium text-gray-900 flex items-center">
                <FontAwesomeIcon icon="fa-light fa-user" class="mr-3 text-primary-500" />
                Personal Information
              </h2>
              <p class="text-sm text-gray-600 mt-1">Your basic profile details</p>
            </div>
            <div class="p-6 space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input v-model="formData.user.first_name" placeholder="First Name" required @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-user" class="text-gray-400" />
                  </template>
                </Input>
                <Input v-model="formData.user.last_name" placeholder="Last Name" required @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-user" class="text-gray-400" />
                  </template>
                </Input>
              </div>
              <Input
                v-model="formData.user.email"
                placeholder="Email Address"
                type="email"
                required
                readonly
                class="bg-gray-50"
              >
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-envelope" class="text-gray-400" />
                </template>
              </Input>
              <Input v-model="formData.user.phone" placeholder="Phone Number" @on:change="markChanged">
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-phone" class="text-gray-400" />
                </template>
              </Input>
            </div>
          </div>

          <!-- Trade Specialization Section -->
          <div>
            <div class="px-6 py-4 border-b border-gray-100">
              <h2 class="text-lg font-medium text-gray-900 flex items-center">
                <FontAwesomeIcon icon="fa-light fa-hammer" class="mr-3 text-primary-500" />
                Trade Specialization
              </h2>
              <p class="text-sm text-gray-600 mt-1">Your professional trade and licensing</p>
            </div>
            <div class="p-6 space-y-4">
              <SelectInput
                v-model="selectedTradeId"
                :options="tradeOptions"
                placeholder="Select Your Trade"
                @update:modelValue="markChanged"
              >
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-tools" class="text-gray-400" />
                </template>
              </SelectInput>
              <Input
                v-model="formData.business.license_number"
                :placeholder="`License Number ${requiresLicense ? '' : '(Optional)'}`"
                :required="requiresLicense"
                @on:change="markChanged"
              >
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-certificate" class="text-gray-400" />
                </template>
              </Input>
            </div>
          </div>
        </div>

        <!-- Business Information Tab -->
        <div v-show="activeTab === 'business'" class="p-6 space-y-4">
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-3">Business Structure</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="bg-white p-3 rounded-lg border border-gray-200">
                <InputRadio
                  v-model="businessStructure"
                  value="personal"
                  id="business-personal"
                  name="business_structure"
                  @update:modelValue="markChanged"
                >
                  <template #text>
                    <label class="grow cursor-pointer" for="business-personal">
                      <span class="block text-sm font-medium">Personal/Individual</span>
                    </label>
                  </template>
                </InputRadio>
              </div>
              <div class="bg-white p-3 rounded-lg border border-gray-200">
                <InputRadio
                  v-model="businessStructure"
                  value="business"
                  id="business-entity"
                  name="business_structure"
                  @update:modelValue="markChanged"
                >
                  <template #text>
                    <label class="grow cursor-pointer" for="business-entity">
                      <span class="block text-sm font-medium">Business Entity</span>
                    </label>
                  </template>
                </InputRadio>
              </div>
            </div>
          </div>

          <div v-if="businessStructure === 'business'" class="space-y-4">
            <Input v-model="formData.business.name" placeholder="Company Name" required @on:change="markChanged">
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-building" class="text-gray-400" />
              </template>
            </Input>
            <Input v-model="formData.business.role" placeholder="Your Role at the Company" @on:change="markChanged">
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-user-tie" class="text-gray-400" />
              </template>
            </Input>
            <Input
              v-model="formData.business.EIN"
              placeholder="Employer Identification Number (EIN)"
              @on:change="markChanged"
            >
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-hashtag" class="text-gray-400" />
              </template>
            </Input>
            <SelectInput
              v-model="formData.business.business_type"
              :options="businessTypeOptions"
              placeholder="Business Type"
              @update:modelValue="markChanged"
            >
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-briefcase" class="text-gray-400" />
              </template>
            </SelectInput>
            <SelectInput
              v-if="formData.business.business_type === 'llc'"
              v-model="formData.business.llc_tax_class"
              :options="llcTaxClassOptions"
              placeholder="LLC Tax Classification"
              @update:modelValue="markChanged"
            >
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-percent" class="text-gray-400" />
              </template>
            </SelectInput>
          </div>
        </div>

        <!-- Experience Tab -->
        <div v-show="activeTab === 'experience'" class="p-6 space-y-6">
          <NumericStepper v-model="experienceYears" :min="0" title="Years in Construction/Trade" />
          <NumericStepper v-model="experienceFlips" :min="0" title="Total Projects Completed" />
        </div>

        <!-- Address Tab -->
        <div v-show="activeTab === 'address'" class="p-6 space-y-6">
          <div>
            <h3 class="text-md font-medium text-gray-900 mb-4">Home Address</h3>
            <div class="space-y-4">
              <Input
                v-model="formData.home_address.street_address"
                placeholder="Street Address"
                @on:change="markChanged"
              >
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-home" class="text-gray-400" />
                </template>
              </Input>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input v-model="formData.home_address.locality" placeholder="City" @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-city" class="text-gray-400" />
                  </template>
                </Input>
                <SelectInput v-model="homeStateId" :options="stateOptions" placeholder="State">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-map" class="text-gray-400" />
                  </template>
                </SelectInput>
                <Input v-model="formData.home_address.zip" placeholder="ZIP Code" @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-mailbox" class="text-gray-400" />
                  </template>
                </Input>
              </div>
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-md font-medium text-gray-900">Mailing Address</h3>
              <label
                for="same_as_home_address"
                class="inline-flex justify-start items-center gap-2 bg-white p-3 rounded-lg cursor-pointer"
              >
                <input
                  v-model="sameAsHome"
                  name="same_as_home_address"
                  id="same_as_home_address"
                  type="checkbox"
                  class="checked:bg-primary-800 text-green-800 rounded-sm scale-125"
                  @change="handleSameAsHomeChange"
                />
                <span class="text-sm text-gray-700">Same as home address</span>
              </label>
            </div>
            <div v-if="!sameAsHome" class="space-y-4">
              <Input
                v-model="formData.mailing_address.street_address"
                placeholder="Street Address"
                @on:change="markChanged"
              >
                <template #prepend>
                  <FontAwesomeIcon icon="fa-light fa-envelope" class="text-gray-400" />
                </template>
              </Input>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input v-model="formData.mailing_address.locality" placeholder="City" @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-city" class="text-gray-400" />
                  </template>
                </Input>
                <SelectInput v-model="mailingStateId" :options="stateOptions" placeholder="State">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-map" class="text-gray-400" />
                  </template>
                </SelectInput>
                <Input v-model="formData.mailing_address.zip" placeholder="ZIP Code" @on:change="markChanged">
                  <template #prepend>
                    <FontAwesomeIcon icon="fa-light fa-mailbox" class="text-gray-400" />
                  </template>
                </Input>
              </div>
            </div>
          </div>
        </div>

        <!-- Banking Tab -->
        <div v-show="activeTab === 'banking'" class="p-6 space-y-4">
          <Input v-model="formData.bank.account_name" placeholder="Account Holder Name" @on:change="markChanged">
            <template #prepend>
              <FontAwesomeIcon icon="fa-light fa-user" class="text-gray-400" />
            </template>
          </Input>
          <Input v-model="formData.bank.name" placeholder="Bank Name" @on:change="markChanged">
            <template #prepend>
              <FontAwesomeIcon icon="fa-light fa-building-columns" class="text-gray-400" />
            </template>
          </Input>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              v-model="formData.bank.account_number"
              placeholder="Account Number"
              type="password"
              @on:change="markChanged"
            >
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-hashtag" class="text-gray-400" />
              </template>
            </Input>
            <Input v-model="formData.bank.routing_number" placeholder="Routing Number" @on:change="markChanged">
              <template #prepend>
                <FontAwesomeIcon icon="fa-light fa-route" class="text-gray-400" />
              </template>
            </Input>
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-3">Account Type</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="bg-white p-3 rounded-lg border border-gray-200">
                <InputRadio
                  v-model="formData.bank.account_type"
                  value="checking"
                  id="account-checking"
                  name="account_type"
                  @update:modelValue="markChanged"
                >
                  <template #text>
                    <label class="grow cursor-pointer" for="account-checking">
                      <span class="block text-sm font-medium">Checking</span>
                    </label>
                  </template>
                </InputRadio>
              </div>
              <div class="bg-white p-3 rounded-lg border border-gray-200">
                <InputRadio
                  v-model="formData.bank.account_type"
                  value="savings"
                  id="account-savings"
                  name="account_type"
                  @update:modelValue="markChanged"
                >
                  <template #text>
                    <label class="grow cursor-pointer" for="account-savings">
                      <span class="block text-sm font-medium">Savings</span>
                    </label>
                  </template>
                </InputRadio>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showSuccess" class="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center mt-6">
        <FontAwesomeIcon icon="fa-light fa-check-circle" class="text-green-500 mr-3" />
        <span class="text-green-800 font-medium">Profile updated successfully!</span>
      </div>
    </div>

    <div v-if="hasChanges" class="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50">
      <Button :loading="saving" @click="saveProfile" size="lg" primary class="w-full shadow-lg"> Save Changes </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted, watch, inject } from 'vue';
import { useAuthStore } from '@/stores/auth';
import type { UserInterface, BusinessInterface, ExperienceInterface, AccountType } from '@/models/user';
import type { IAddress, IState } from '@/models/address';
import type { TradeInterface } from '@/models/trade';
import type { TAlert } from '@/models/generic';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import axios from 'axios';

import Input from '@/components/Form/Input.vue';
import SelectInput from '@/components/Form/SelectInput.vue';
import Button from '@/components/Form/Button.vue';
import NumericStepper from '@/components/Form/NumericStepper.vue';
import InputRadio from '@/components/Form/InputRadio.vue';

const store = useAuthStore();
const alert = inject('alert') as TAlert;

const saving = ref(false);
const showSuccess = ref(false);
const hasChanges = ref(false);
const businessStructure = ref<'personal' | 'business'>('personal');
const sameAsHome = ref(true);
const selectedTradeId = ref<number | null>(null);
const activeTab = ref<string>('personal');

const stateOptions = ref<{ value: number; label: string }[]>([]);
const trades = ref<TradeInterface[]>([]);
const tradeOptions = computed(() => trades.value.map((trade) => ({ value: trade.id, label: trade.name })));

const tabContent = {
  personal: 'Personal',
  business: 'Business',
  experience: 'Experience',
  address: 'Address',
  banking: 'Banking'
};

const businessTypeOptions = [
  { value: 'sole_proprietor', label: 'Sole Proprietor' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'c_corporation', label: 'C Corporation' },
  { value: 's_corporation', label: 'S Corporation' },
  { value: 'llc', label: 'LLC' },
  { value: 'trust', label: 'Trust' }
];

const llcTaxClassOptions = [
  { value: 'C', label: 'Corporation (C)' },
  { value: 'S', label: 'S Corporation (S)' },
  { value: 'P', label: 'Partnership (P)' }
];

const requiresLicense = computed(() => {
  const selectedTrade = trades.value.find((t) => t.id === selectedTradeId.value);
  return selectedTrade?.requires_license ?? false;
});

const homeStateId = computed({
  get: () => formData.home_address.state_id || null,
  set: (value: number | null) => {
    formData.home_address.state_id = value;
    markChanged();
  }
});

const mailingStateId = computed({
  get: () => formData.mailing_address.state_id || null,
  set: (value: number | null) => {
    formData.mailing_address.state_id = value;
    markChanged();
  }
});

const experienceYears = computed({
  get: () => formData.experience.years || 0,
  set: (value: number) => {
    formData.experience.years = value;
    markChanged();
  }
});

const experienceFlips = computed({
  get: () => formData.experience.total_flips_done || 0,
  set: (value: number) => {
    formData.experience.total_flips_done = value;
    markChanged();
  }
});

const formData = reactive<{
  user: Partial<UserInterface>;
  business: Partial<BusinessInterface>;
  experience: Partial<ExperienceInterface>;
  home_address: Partial<IAddress>;
  mailing_address: Partial<IAddress>;
  bank: {
    account_name: string | null;
    name: string | null;
    account_number: string | null;
    routing_number: string | null;
    account_type: AccountType | null;
  };
}>({
  user: {
    first_name: '',
    last_name: '',
    email: '',
    phone: ''
  },
  business: {
    name: null,
    license_number: null,
    EIN: null,
    role: null,
    business_type: null,
    llc_tax_class: null
  },
  experience: {
    years: 0 as number,
    total_flips_done: 0 as number,
    rental_currently_owned: 0 as number,
    rental_owned_for_past_ten_year: 0 as number
  },
  home_address: {
    street_address: '',
    locality: '',
    state_id: null as number | null,
    zip: ''
  },
  mailing_address: {
    street_address: '',
    locality: '',
    state_id: null as number | null,
    zip: ''
  },
  bank: {
    account_name: null,
    name: null,
    account_number: null,
    routing_number: null,
    account_type: null
  }
});

watch(selectedTradeId, (newTradeId) => {
  if (newTradeId) {
    const selectedTrade = trades.value.find((t) => t.id === newTradeId);
    if (selectedTrade) {
      store.setTrade(selectedTrade);
      markChanged();
    }
  }
});

watch(businessStructure, (newStructure) => {
  if (newStructure === 'personal') {
    Object.assign(formData.business, {
      name: null,
      license_number: null,
      EIN: null,
      role: null,
      business_type: null,
      llc_tax_class: null
    });
  }
  markChanged();
});

function markChanged() {
  hasChanges.value = true;
}

function handleSameAsHomeChange() {
  if (sameAsHome.value) {
    Object.assign(formData.mailing_address, formData.home_address);
  }
  markChanged();
}

async function saveProfile() {
  saving.value = true;
  showSuccess.value = false;
  alert();

  try {
    if (formData.user.first_name || formData.user.last_name || formData.user.phone) {
      store.setUser({
        ...store.user,
        ...formData.user
      } as UserInterface);
    }

    if (businessStructure.value === 'business') {
      store.setBusiness(formData.business as BusinessInterface);
    } else {
      store.setBusiness({ name: null } as BusinessInterface);
    }

    store.setExperience(formData.experience as ExperienceInterface);

    store.setHomeAddress(formData.home_address as IAddress);

    if (sameAsHome.value) {
      store.setMailingAddress(formData.home_address as IAddress);
    } else {
      store.setMailingAddress(formData.mailing_address as IAddress);
    }

    if (formData.bank.account_name || formData.bank.name) {
      store.setBanks([formData.bank]);
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));

    hasChanges.value = false;
    showSuccess.value = true;

    alert('Profile updated successfully! 🎉', 'success');

    setTimeout(() => {
      showSuccess.value = false;
    }, 3000);
  } catch (error) {
    console.error('Error saving profile:', error);
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  try {
    const statesResponse = await axios.get('http://localhost/api/states');
    stateOptions.value = statesResponse.data.map((state: IState) => ({
      value: state.id,
      label: state.name
    }));

    const tradesResponse = await axios.get('http://localhost/api/trades-list');
    trades.value = tradesResponse.data;

    const userResponse = await axios.get('http://localhost/api/user');
    const userProfileData = userResponse.data;

    if (userProfileData.user) {
      Object.assign(formData.user, userProfileData.user);
    }

    if (userProfileData.trade) {
      selectedTradeId.value = userProfileData.trade.id;
    }

    if (userProfileData.business) {
      if (userProfileData.business.name) {
        businessStructure.value = 'business';
        Object.assign(formData.business, userProfileData.business);
      } else {
        businessStructure.value = 'personal';
      }
    }

    if (userProfileData.experience) {
      Object.assign(formData.experience, userProfileData.experience);
    }

    if (userProfileData.home_address) {
      Object.assign(formData.home_address, userProfileData.home_address);
    }

    if (userProfileData.mailing_address) {
      const homeAddr = userProfileData.home_address;
      const mailAddr = userProfileData.mailing_address;

      if (
        homeAddr &&
        mailAddr &&
        homeAddr.street_address === mailAddr.street_address &&
        homeAddr.locality === mailAddr.locality &&
        homeAddr.state_id === mailAddr.state_id &&
        homeAddr.zip === mailAddr.zip
      ) {
        sameAsHome.value = true;
      } else {
        sameAsHome.value = false;
        Object.assign(formData.mailing_address, userProfileData.mailing_address);
      }
    }

    if (userProfileData.banks && userProfileData.banks.length > 0) {
      Object.assign(formData.bank, userProfileData.banks[0]);
    }

    store.setProfile(userProfileData);
  } catch (error) {
    console.error('Error loading profile data:', error);

    const profile = store.profile;

    if (profile.user) {
      Object.assign(formData.user, profile.user);
    }

    if (profile.trade) {
      selectedTradeId.value = profile.trade.id;
    }

    if (profile.business?.name) {
      businessStructure.value = 'business';
      Object.assign(formData.business, profile.business);
    }

    if (profile.experience) {
      Object.assign(formData.experience, profile.experience);
    }

    if (profile.home_address) {
      Object.assign(formData.home_address, profile.home_address);
    }

    if (profile.mailing_address) {
      Object.assign(formData.mailing_address, profile.mailing_address);
    }

    if (profile.banks && profile.banks.length > 0) {
      Object.assign(formData.bank, profile.banks[0]);
    }
  }
});
</script>
