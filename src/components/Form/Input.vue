<template>
  <div
    class="bg-white px-2 sm:px-3 rounded-lg input-container"
    :class="{
      'py-1': !hasTopContent,
      'pb-1': hasTopContent,
      'is-invalid': isInvalid,
      'is-readonly': readonly
    }"
    @click="() => (readonly ? null : element?.focus())"
  >
    <slot name="prepend-top" />
    <div class="flex align-items-center gap-1 items-center">
      <slot name="prepend" />
      <div class="grow">
        <input
          ref="element"
          class="h-full w-full focus:outline-none focus:ring-0 border-0 text-sm sm:text-base"
          :class="[inputClass, { 'py-2': !hasTopContent && size === 'md', 'cursor-not-allowed': readonly }]"
          :value="model || value"
          :name="name"
          :required="required"
          :readonly="readonly"
          :placeholder="placeholder"
          :maxlength="maxlength"
          :minlength="minlength"
          :data-pattern-msg="dataPatternMsg"
          :pattern="pattern"
          :max="max"
          :id="id"
          :min="min"
          :type="type"
          @input="changed"
          @blur="blurred"
          @focus="focused"
        />
      </div>
      <svg
        v-if="error !== null"
        class="shrink-0 size-6 text-red-500"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" x2="12" y1="8" y2="12"></line>
        <line x1="12" x2="12.01" y1="16" y2="16"></line>
      </svg>
      <slot name="append" />
    </div>
    <p v-if="error !== null" class="text-sm text-red-600">{{ error }}</p>
  </div>
</template>
<script setup lang="ts">
import { computed, type Ref, ref, useSlots } from 'vue';

type InputValue = string | number | Date;

const emit = defineEmits<{
  (e: 'on:change', event: Event): void;
  (e: 'on:blur', event: Event): void;
  (e: 'on:focus', event: Event): void;
}>();

const props = withDefaults(
  defineProps<{
    modelValue?: InputValue | null;
    value?: InputValue;
    name?: string;
    placeholder?: string;
    isNumber?: string;
    required?: boolean;
    readonly?: boolean;
    maxlength?: string | number;
    minlength?: string | number;
    max?: string | number;
    min?: string | number;
    type?: string;
    id?: string;
    pattern?: string;
    dataPatternMsg?: string;
    isInvalid?: boolean;
    size?: 'sm' | 'lg' | 'md';
    inputClass?: string | object;
  }>(),
  {
    type: 'text',
    size: 'md',
    readonly: false
  }
);

const slots = useSlots();
const model = defineModel<InputValue | null | undefined>();
const element = ref() as Ref<HTMLInputElement>;
const hasTopContent = computed(() => slots['prepend-top'] !== undefined);
const error = ref<string | null>(null);

function changed(e: Event): void {
  if (props.readonly) return;

  emit('on:change', e);
  const value = (e.target as HTMLInputElement)?.value;

  error.value = null;
  if (props.isNumber !== undefined) {
    return validateNumber(value);
  }

  model.value = value;
}

function blurred(e: Event): void {
  emit('on:blur', e);
}

function focused(e: Event): void {
  emit('on:focus', e);
}

function validateNumber(value: string) {
  if (value.trim() !== '' && !/^\d+$/.test(value)) {
    error.value = props.isNumber as string;
    return;
  }

  model.value = value;
}
</script>
<style scoped lang="scss">
.is-invalid {
  @apply border-2 border-red-300;
}

.is-readonly {
  @apply bg-gray-50 cursor-not-allowed;

  input {
    @apply bg-transparent text-gray-600;
  }
}
</style>
