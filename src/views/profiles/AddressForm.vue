<template>
  <div>
    <div class="relative">
      <Input
        id="address-input"
        v-model="addressData.street_address"
        placeholder="Address"
        class="mb-4 address-input-group"
        minlength="3"
        maxlength="200"
        required
      >
        <template #prepend>
          <FontAwesomeIcon :icon="['fal', 'location-dot']" />
        </template>
      </Input>
    </div>

    <div class="w-full flex flex-col sm:flex-row justify-start items-start sm:gap-4">
      <div class="w-full sm:w-3/5 mb-4 space-y-1">
        <Input
          v-model="addressData.unit_number"
          placeholder="Address 2"
          class="address-input-group"
          minlength="1"
          maxlength="200"
        >
          <template #prepend>
            <FontAwesomeIcon :icon="['fal', 'location-dot']" />
          </template>
        </Input>
        <p class="text-xs sm:text-sm">Additional address information (apartment, suite, floor, unit, etc.)</p>
      </div>
      <div class="w-full sm:w-2/5">
        <SelectInput
          v-model="addressData.unit_type"
          :options="['Apartment', 'Suite', 'Floor', 'Building', 'Unit', 'Other']"
          class="mb-4 address-input-group"
        >
          <template #prepend>
            <FontAwesomeIcon :icon="['fal', 'fa-route']" />
          </template>
        </SelectInput>
      </div>
    </div>

    <Input
      v-model="addressData.locality"
      placeholder="City"
      class="mb-4 address-input-group"
      minlength="3"
      maxlength="200"
      required
    >
      <template #prepend>
        <FontAwesomeIcon :icon="['fal', 'location-dot']" />
      </template>
    </Input>

    <SelectInput
      v-model="addressData.state_id"
      :options="stateOptions"
      placeholder="State"
      name="state"
      class="mb-4 address-input-group"
      required
    >
      <template #prepend>
        <FontAwesomeIcon :icon="['fal', 'location-dot']" />
      </template>
    </SelectInput>

    <Input
      v-model="addressData.zip"
      placeholder="Zip Code"
      class="mb-4 address-input-group"
      minlength="3"
      maxlength="100"
      required
    >
      <template #prepend>
        <FontAwesomeIcon :icon="['fal', 'location-dot']" />
      </template>
    </Input>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, inject } from 'vue';
import axios from 'axios';
import { Loader } from '@googlemaps/js-api-loader';

import type { TAlert } from '@/models/generic';
import Input from '@/components/Form/Input.vue';
import SelectInput from '@/components/Form/SelectInput.vue';
import type { IAddress, IState } from '@/models/address';
import { formatAddress } from '@/helpers/maps';

const emit = defineEmits<{
  (e: 'on:change', data: Partial<IAddress>): void;
}>();
const props = defineProps<{ data?: Partial<IAddress> | null }>();
const alert = inject('alert') as TAlert;

const stateOptions = ref<{ value: string; label: string }[]>([]);

axios.get('states').then(({ data }) => {
  stateOptions.value = data.map((state: IState) => ({ value: state.id, label: state.name }));
});

const defaultAddressData: Partial<IAddress> = {
  street_address: '',
  unit_number: '',
  unit_type: '',
  locality: '',
  state_id: null,
  zip: ''
};

const addressData = reactive<Partial<IAddress>>(props.data ? { ...props.data } : { ...defaultAddressData });

watch(
  () => addressData,
  () => emit('on:change', addressData),
  { deep: true }
);

const selectAddress = async (address: Record<string, string>) => {
  try {
    const state_id = stateOptions.value.find(
      (state) => state.label.toUpperCase() === address.state.toUpperCase()
    )?.value;
    addressData.street_address = `${address.street_number ? address.street_number + ' ' : ''} ${address.route}`;
    addressData.locality = address.city;
    addressData.state_id = state_id ? +state_id : null;
    addressData.zip = address.zip;
  } catch (error) {
    console.log(error);
    alert('An error occurred while fetching address details. Please try again.');
  }
};

const loader = new Loader({ apiKey: import.meta.env.VITE_GOOGLE_API_KEY, libraries: ['places'] });
loader.importLibrary('places').then(() => {
  const input = document.getElementById('address-input') as HTMLInputElement;
  const options = {
    componentRestrictions: { country: 'us' },
    fields: ['address_components'],
    types: ['address']
  };

  // @ts-ignore
  const autocomplete = new google.maps.places.Autocomplete(input, options);

  // @ts-ignore
  google.maps.event.addListener(autocomplete, 'place_changed', () => {
    const place = autocomplete.getPlace();
    selectAddress(formatAddress(place));
  });
});
</script>

<style>
/* Override Google's default autocomplete address list style */
.pac-container {
  @apply -ml-7 min-w-max shadow-sm rounded-md !important;
}

.pac-item {
  @apply px-3 py-1.5 text-base !important;
}

.pac-matched {
  @apply text-base text-primary-500 !important;
}

.pac-item:hover {
  @apply hover:bg-gray-100 !important;
}
</style>
