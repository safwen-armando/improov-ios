<template>
  <div class="mb-auto">
    <NumericStepper :min="0" v-model="formData.years" class="pb-3 sm:pb-4 border-b" title="Years in real estate" />
    <NumericStepper
      :min="0"
      v-model="formData.total_flips_done"
      class="pb-3 py-4 border-b"
      title="Total flips done to date"
    />
    <NumericStepper
      :min="0"
      v-model="formData.rental_currently_owned"
      class="pb-3 py-4 border-b"
      title="Currently owned rental properties"
    />
    <NumericStepper
      :min="0"
      v-model="formData.rental_owned_for_past_ten_year"
      class="pb-3 py-4 border-b"
      title="Total owned rental properties in the past 10 years"
    />
  </div>
  <div class="py-5">
    <Button size="lg" class="w-full" @click="next">Next</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import { reactive } from 'vue';
import NumericStepper from '@/components/Form/NumericStepper.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const formData = reactive({
  years: 0,
  total_flips_done: 0,
  rental_currently_owned: 0,
  rental_owned_for_past_ten_year: 0
});

Object.assign(formData, store.profile?.experience);

function next() {
  store.setExperience(formData);
  emit('on:next');
}
</script>
