<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">
        Share your home address with us, and we'll match you with projects nearby.
      </h1>
    </div>
    <div ref="formContainer">
      <AddressForm @on:change="updateForm" :data="(({ same_as_home, ...o }) => o)(formData)" />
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

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const formData = reactive<Partial<IAddress>>({
  street_address: '',
  unit_number: '',
  unit_type: '',
  locality: '',
  state_id: null,
  zip: ''
});

Object.assign(formData, store.profile.home_address);

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  formData.street_address = formData.street_address || '123 Street R';
  formData.unit_number = '';
  formData.unit_type = '';
  formData.locality = formData.locality || 'San Antonio';
  formData.state_id = formData.state_id || 44;
  formData.zip = formData.zip || '78216';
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
  store.setHomeAddress(formData);
  emit('on:next');
}
</script>
