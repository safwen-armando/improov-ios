<template>
  <div
    class="bg-white px-2 sm:px-3 rounded-lg input-container"
    :class="{ 'py-1': !hasTopContent, 'pb-1': hasTopContent, 'is-invalid': isInvalid }"
    @click="() => element?.focus()"
  >
    <slot name="prepend-top" />
    <div class="flex align-items-center gap-1 items-center">
      <slot name="prepend" />
      <div class="grow">
        <select
          ref="element"
          class="h-full w-full focus:outline-none focus:ring-0 border-0 text-sm sm:text-base"
          :class="[inputClass, { 'py-2': !hasTopContent && size === 'md' }]"
          :value="modelValue || value"
          :name="name"
          :required="required"
          :id="id"
          @change="changed"
        >
          <option disabled value="">{{ placeholder }}</option>
          <option v-for="(option, index) in options" :key="index" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>
      <slot name="append" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, useSlots } from 'vue';

type InputValue = string | number | Date;

const emit = defineEmits<{
  (e: 'update:modelValue', value: InputValue): void;
}>();

const props = withDefaults(
  defineProps<{
    modelValue?: InputValue | null;
    value?: InputValue;
    name?: string;
    placeholder?: string;
    required?: boolean;
    id?: string;
    isInvalid?: boolean;
    size?: 'sm' | 'lg' | 'md';
    inputClass?: string | object;
    options: OptionsProp | string[] | number[];
  }>(),
  {
    size: 'md',
    placeholder: 'Select Option'
  }
);

type OptionsProp = {
  value: string | number;
  label: string;
}[];

const slots = useSlots();
const element = ref<HTMLInputElement | null>(null);
const hasTopContent = computed(() => slots['prepend-top'] !== undefined);
const options = computed(() => props.options.map((o) => (typeof o !== 'object' ? { value: o, label: o } : o)));

function changed(e: Event): void {
  emit('update:modelValue', (e.target as HTMLInputElement)?.value as InputValue);
}
</script>
<style scoped lang="scss">
.is-invalid {
  @apply border-2 border-red-300;
}
</style>
