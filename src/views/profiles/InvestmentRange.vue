<template>
  <div class="mb-auto">
    <div class="my-4">
      <h1 class="text-base-300 font-medium text-sm sm:text-base">
        This is not the full purchase price of the property , does not include any loan on the property
      </h1>
    </div>

    <div class="space-y-2 my-2 sm:my-4">
      <div ref="accountTypeInput" class="mb-5 flex justify-start items-center gap-3 sm:gap-6 flex-wrap">
        <InputRadio
          required
          v-for="(investmentRange, i) in investmentRanges"
          :key="`type-${i}`"
          v-model="investment_range"
          name="investment_range"
          :value="investmentRange.value"
          :id="`input-${i}`"
          class="bg-white p-3 rounded-lg w-full"
        >
          <template #text>
            <label class="grow" :for="`input-${i}`">
              <span class="block capitalize">{{ investmentRange.name }}</span>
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
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import { inject, ref } from 'vue';
import type { TAlert } from '@/models/generic';
import { validateInputs } from '@/middlewares/form';
import InputRadio from '@/components/Form/InputRadio.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const alert = inject('alert') as TAlert;
const formContainer = ref<HTMLDivElement | null>(null);
const accountTypeInput = ref<HTMLInputElement | null>(null);
const investment_range = ref<string>('');

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  investment_range.value = 'Between $25,000 to $40,000 cash investment per offer';
}

const investmentRanges = ref([
  {
    name: 'Between $25,000 to $40,000 cash investment per offer',
    value: '25000-40000'
  },
  {
    name: 'Between $40,000 to $55,000 cash investment per offer',
    value: '40000-55000'
  },
  {
    name: 'Between $55,000 to $75,000 cash investment per offer',
    value: '55000-75000'
  },
  {
    name: 'Any of the above',
    value: 'any'
  }
]);

if (store.profile.investment_range) {
  Object.assign(investment_range.value, store.profile.investment_range);
}

function submit() {
  const error = validateInputs(formContainer.value as Element);
  if (error !== null) {
    return alert(error);
  }

  if (investment_range.value === null) {
    accountTypeInput.value?.classList.add('error');
    return alert('Please select an investment_range');
  }

  store.setInvestmentRange(investment_range.value);
  emit('on:next');
}
</script>

<style scoped lang="css">
.error {
  border: 1px solid red;
}
</style>
