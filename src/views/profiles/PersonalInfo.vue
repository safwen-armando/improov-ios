<template>
  <div class="mb-auto">
    <div class="my-4" v-if="isContractor">
      <InfoBox>
        This form is used to fill out W9 and ACH documents, which will be sent to the accounting department. Please
        carefully fill this form with the information you wish to be paid under.
      </InfoBox>
    </div>
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">
        We'd like to help you succeed, tell us more about yourself
      </h1>
    </div>
    <div ref="formContainer">
      <Input
        v-model="formData.phone"
        placeholder="Phone Number"
        class="mb-2 sm:mb-4"
        required
        minlength="9"
        maxlength="15"
      >
        <template #prepend>
          <FontAwesomeIcon :icon="['fal', 'phone']" />
        </template>
      </Input>

      <Input
        v-model="formData.ssn"
        v-if="!store.isOperator"
        placeholder="Social Security Number (SSN)"
        is-number="Please enter numbers only."
        maxlength="9"
        minlength="9"
        class="mb-2 sm:mb-4"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-hashtag" />
        </template>
      </Input>

      <Input v-model="formData.credit_score" v-if="store.isOperator" min="350" max="850" placeholder="Credit Score">
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-gauge-low" />
        </template>
      </Input>
    </div>
  </div>
  <div class="mt-10 pb-5">
    <Button size="lg" class="w-full" @click="submit">Next</Button>
  </div>
</template>
<script lang="ts" setup>
import Input from '@/components/Form/Input.vue';
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import { inject, reactive, ref } from 'vue';
import type { TAlert } from '@/models/generic';
import { validateInputs } from '@/middlewares/form';
import type { UserInterface } from '@/models/user';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import axios from 'axios';
import InfoBox from '@/components/InfoBox.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const user = store.user as UserInterface;
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const isContractor = store.profile.role === 'contractor';
const formData = reactive({
  phone: user.phone,
  ssn: user.ssn,
  credit_score: user.credit_score
});

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  const num = Math.floor(1000 + Math.random() * 9000);
  formData.phone ??= '832332' + num;
  formData.ssn ??= '74115' + num;
}

async function submit() {
  alert();
  const error = validateInputs(formContainer.value as Element);
  if (error !== null) {
    return alert(error);
  }

  store.setUser(Object.assign({}, user, formData));

  await axios.post('auth/validate?type=personal', store.profile);
  emit('on:next');
}
</script>
