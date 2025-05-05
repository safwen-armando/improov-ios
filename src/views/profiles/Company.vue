<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">You've built an amazing company, so show it off</h1>
    </div>
    <div class="my-4" v-if="isContractor">
      <InfoBox>
        This form is used to fill out W9 and ACH documents, which will be sent to the accounting department. Please
        carefully fill this form with the information you wish to be paid under.
      </InfoBox>
    </div>
    <div ref="formContainer">
      <Input v-model="formData.name" placeholder="Company Name" class="mb-4" minlength="3" maxlength="200" required>
        <template #prepend>
          <FontAwesomeIcon :icon="['fal', 'building']" />
        </template>
      </Input>

      <Input
        v-model="formData.license_number"
        v-if="isContractor"
        :placeholder="`License Number ${store.requiresLicense ? '' : '(Optional)'}`"
        class="mb-4"
        minlength="3"
        maxlength="200"
        :required="store.requiresLicense"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-building-memo" />
        </template>
      </Input>

      <Input
        v-model="formData.role"
        v-if="isContractor"
        placeholder="Your role at the company"
        minlength="3"
        maxlength="200"
        class="mb-4"
        required
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-user" />
        </template>
      </Input>

      <Input
        v-model="formData.EIN"
        placeholder="Employer Identification Number (EIN)"
        is-number="Please enter numbers only, without dashes."
        minlength="9"
        maxlength="9"
        required
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-hashtag" />
        </template>
      </Input>
    </div>
  </div>

  <div class="my-5">
    <Button size="lg" class="w-full" @click="submit">Next</Button>
  </div>
</template>
<script lang="ts" setup>
import Input from '@/components/Form/Input.vue';
import { inject, onMounted, reactive, ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import type { TAlert } from '@/models/generic';
import { FormValidator, validateInputs } from '@/middlewares/form';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import type { BusinessInterface, UserInterface } from '@/models/user';
import InfoBox from '@/components/InfoBox.vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import contractor from '@/router/contractor.ts';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const isContractor = store.profile.role === 'contractor';
const user = store.user as UserInterface;
const isProcessing = ref<boolean>(false);
//@ts-ignore
onMounted(() => (validator = new FormValidator(formContainer.value)));
const formData = reactive<BusinessInterface>({
  name: null,
  license_number: null,
  EIN: null,
  role: null,
  business_type: null,
  llc_tax_class: null
});

Object.assign(formData, store.profile?.business);

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  formData.name = formData.name || 'Improov';
  formData.license_number ??= '123456789';
  formData.EIN ??= '123456789';
  formData.role ??= 'COO';
  formData.llc_tax_class ??= 'C';
  formData.business_type ??= 'sole_proprietor';
}

function submit(): void {
  const error = validateInputs(formContainer.value as Element);

  if (error) {
    return alert(error);
  }

  isProcessing.value = true;
  store.setBusiness(formData);
  if (formData.name) {
    store.setUser(Object.assign({}, user, { phone: null, ssn: null }));
  }
  axios
    .post('auth/validate?type=ein', store.profile)
    .then(() => emit('on:next'))
    .catch(() => (isProcessing.value = false));

}
</script>
