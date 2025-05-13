<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">
        We want to compensate your hard work quickly and securely.
      </h1>
    </div>
    <div ref="formContainer">
      <Input
        v-model="formData.account_name"
        placeholder="Account Holder Name"
        required
        minlength="3"
        maxlength="255"
        class="mb-2 sm:mb-4"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-user" />
        </template>
      </Input>
      <Input
        v-model="formData.name"
        placeholder="Bank Name"
        required
        minlength="3"
        maxlength="255"
        class="mb-2 sm:mb-4"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-building-columns" />
        </template>
      </Input>
      <Input
        v-model="formData.account_number"
        class="mb-2 sm:mb-4"
        placeholder="Account Number"
        required
        minlength="3"
        maxlength="20"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-hashtag" />
        </template>
      </Input>
      <Input
        v-model="formData.routing_number"
        placeholder="Routing Number"
        required
        minlength="3"
        maxlength="20"
        class="mb-2 sm:mb-4"
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-hashtag" />
        </template>
      </Input>
    </div>

    <div class="space-y-2 my-2 sm:my-4">
      <label for="account_type"> Account Type </label>
      <div ref="accountTypeInput" class="w-full mb-5 flex justify-start items-center gap-3 sm:gap-6 flex-nowrap">
        <InputRadio
          required
          v-for="(type, i) in accountTypes"
          :key="`type-${i}`"
          v-model="formData.account_type"
          name="account_type"
          :value="type"
          :id="`input-${i}`"
          class="bg-white p-3 rounded-lg w-full"
        >
          <template #text>
            <label class="grow" :for="`input-${i}`">
              <span class="block capitalize">{{ type }}</span>
            </label>
          </template>
        </InputRadio>
      </div>
    </div>
  </div>
  <div class="my-5">
    <Button class="w-full" size="lg" @click="submit">Submit</Button>
  </div>
</template>
<script lang="ts" setup>
import Input from '@/components/Form/Input.vue';
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import { inject, reactive, ref } from 'vue';
import type { TAlert } from '@/models/generic';
import { validateInputs } from '@/middlewares/form';
import { type AccountType } from '@/models/user';
import InputRadio from '@/components/Form/InputRadio.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const accountTypeInput = ref<HTMLInputElement | null>(null);

type BankInterface = {
  name: string | null;
  account_name: string | null;
  account_number: string | null;
  routing_number: string | null;
  account_type: string | null;
};

const formData = reactive<BankInterface>({
  name: null,
  account_name: null,
  account_number: null,
  routing_number: null,
  account_type: null
});

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  formData.name = 'BANK OF AMERICA, N.A.';
  formData.account_name = 'Foo Bar';
  formData.account_number = '811221902';
  formData.routing_number = '111000012';
  formData.account_type = 'checking';
}

const accountTypes = ref<AccountType[]>(['checking', 'savings']);

if (store.profile.banks) {
  Object.assign(formData, store.profile.banks[0]);
}

function submit() {
  const error = validateInputs(formContainer.value as Element);
  if (error !== null) {
    return alert(error);
  }

  if (formData.account_type === null) {
    accountTypeInput.value?.classList.add('error');
    return alert('Please select an account type');
  }

  store.setBanks([formData]);
  emit('on:next');
}
</script>

<style scoped lang="css">
.error {
  border: 1px solid red;
}
</style>
