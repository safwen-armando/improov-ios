<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">What type of business do you have?</h1>
    </div>

    <ul class="px-3">
      <li
        v-for="type in business_types"
        :key="type.label"
        @click="() => (formData.business_type = type.value)"
        class="mb-2 cursor-pointer position-relative border-b py-3"
      >
        <InputRadio
          size="sm"
          :checked="formData.business_type === type.value"
          :value="type.value"
          :label="type.label"
        />
      </li>
    </ul>

    <div v-if="formData.business_type === 'llc'" class="space-y-4 my-6">
      <label for="business_type" class="font-semibold text-sm sm:text-base"> LLC Tax Classification </label>
      <ul class="px-3">
        <li
          v-for="type in llc_tax_class_options"
          :key="type.label"
          @click="() => (formData.llc_tax_class = type.value)"
          class="mb-2 cursor-pointer position-relative border-b py-3"
        >
          <InputRadio
            size="sm"
            :checked="formData.llc_tax_class === type.value"
            :value="type.value"
            :label="type.label"
          />
        </li>
      </ul>
    </div>

    <div class="my-5">
      <Button size="lg" class="w-full" @click="submit">Next</Button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, watch, inject } from 'vue';
import type { TAlert } from '@/models/generic';
import InputRadio from '@/components/Form/InputRadio.vue';
import { useAuthStore } from '@/stores/auth';
import { type BusinessType, type LLCTaxClass } from '@/models/user';
import Button from '@/components/Form/Button.vue';

const store = useAuthStore();

const alert = inject('alert') as TAlert;

const emit = defineEmits<{ (e: 'on:next'): void }>();

const formData = reactive({
  business_type: null as string | null,
  llc_tax_class: null as string | null
});

const business_types: { label: string; value: BusinessType }[] = [
  { label: 'Sole Proprietor', value: 'sole_proprietor' },
  { label: 'Partnership', value: 'partnership' },
  { label: 'C Corporation', value: 'c_corporation' },
  { label: 'S Corporation', value: 's_corporation' },
  { label: 'Trust/Estate', value: 'trust' },
  { label: 'LLC', value: 'llc' }
];

const llc_tax_class_options: { label: string; value: LLCTaxClass }[] = [
  {
    label: 'C = C corporation',
    value: 'C'
  },
  {
    label: 'S = S corporation',
    value: 'S'
  },
  {
    label: 'P = Partnership',
    value: 'P'
  }
];

watch(
  () => formData.business_type,
  (value) => {
    if (value !== 'llc') {
      formData.llc_tax_class = null;
    }
  }
);

function submit() {
  const errors = [];
  if (!formData.business_type) {
    errors.push('Business type is required');
  } else {
    formData.business_type === 'llc' && !formData.llc_tax_class ? errors.push('Tax Class is required') : null;
  }

  if (errors.length) {
    return alert(errors);
  }

  store.setBusiness(Object.assign({}, store.profile.business, formData));

  emit('on:next');
}
</script>
