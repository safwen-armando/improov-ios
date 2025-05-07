<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">
        Share your mailing address with us, and we'll match you with projects nearby.
      </h1>
    </div>
    <div>
      <label
        for="use_home_address"
        class="inline-flex justify-start items-center gap-2 bg-white p-3 rounded-lg w-full mb-2"
      >
        <input
          v-model="formData.same_as_home"
          name="use_home_address"
          id="use_home_address"
          type="checkbox"
          class="checked:bg-primary-800 text-green-800 rounded-sm scale-125"
        />
        <span> Use Home My Address </span>
      </label>

      <div v-show="!formData.same_as_home" ref="formContainer">
        <Separator>OR</Separator>
        <AddressForm @on:change="updateForm" :data="(({ same_as_home, ...o }) => o)(formData)" />
      </div>
    </div>
  </div>

  <div class="my-5">
    <Button size="lg" class="w-full" @click="submit">Submit</Button>
  </div>
</template>
<script lang="ts" setup>
import type { IAddress } from '@/models/address';
import { inject, reactive, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import type { TAlert } from '@/models/generic';
import { validateInputs } from '@/middlewares/form';
import Button from '@/components/Form/Button.vue';
import AddressForm from './AddressForm.vue';
import Separator from '@/components/Separator.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const formData = reactive<Partial<IAddress & { same_as_home: boolean }>>({
  same_as_home: false,
  street_address: '',
  route: '',
  route_type: '',
  locality: '',
  state_id: null,
  zip: ''
});

Object.assign(formData, store.profile.home_address);

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  formData.same_as_home = true;
}

function updateForm(data: Partial<IAddress>) {
  Object.assign(formData, data);
}

function submit() {
  const error = validateInputs(formContainer.value as Element);
  if (error !== null) {
    return alert(error);
  }
  if (!formData.state_id) {
    return alert('State is required.');
  }

  // @ts-ignore
  store.setMailingAddress(formData);
  emit('on:next');
}
</script>
