<template>
  <div
    class="bg-white px-2 rounded-lg input-container"
    :class="{
      'py-1': !hasTopContent,
      'pb-1': hasTopContent,
      'is-invalid': isInvalid,
      'readonly': readonly
    }"
    @click="readonly ? null : () => element?.focus()"
  >
    <slot name="prepend-top" />
    <div class="flex align-items-start gap-1">
      <slot name="prepend" />
      <div class="grow">
        <textarea
          ref="element"
          class="h-full w-full focus:outline-none focus:ring-0 border-0 text-sm sm:text-base resize-y"
          :class="[textareaClass, { 'py-2': !hasTopContent, 'readonly': readonly }]"
          :value="model || value"
          :name="name"
          :required="required"
          :placeholder="placeholder"
          :maxlength="maxlength"
          :minlength="minlength"
          :id="id"
          :rows="rows"
          :cols="cols"
          :readonly="readonly"
          @input="changed"
          @blur="blurred"
          @focus="focused"
        />
      </div>
      <div class="flex flex-col items-center gap-1 mt-2">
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
    </div>
    <div class="flex justify-between items-center mt-1">
      <p v-if="error !== null" class="text-sm text-red-600">{{ error }}</p>
      <p
        v-if="showCharCount && maxlength"
        class="text-xs text-gray-500 ml-auto"
        :class="{ 'text-red-500': characterCount >= Number(maxlength) }"
      >
        {{ characterCount }}/{{ maxlength }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type Ref, ref, useSlots } from 'vue';

type TextAreaValue = string;

const emit = defineEmits<{
  (e: 'on:change', event: Event): void;
  (e: 'on:blur', event: Event): void;
  (e: 'on:focus', event: Event): void;
}>();

const props = withDefaults(
  defineProps<{
    modelValue?: TextAreaValue | null;
    value?: TextAreaValue;
    name?: string;
    placeholder?: string;
    required?: boolean;
    readonly?: boolean;
    maxlength?: string | number;
    minlength?: string | number;
    id?: string;
    isInvalid?: boolean;
    textareaClass?: string | object;
    rows?: number;
    cols?: number;
    showCharCount?: boolean;
  }>(),
  {
    rows: 3,
    showCharCount: false,
    readonly: false
  }
);

const slots = useSlots();
const model = defineModel<TextAreaValue | null | undefined>();
const element = ref() as Ref<HTMLTextAreaElement>;
const hasTopContent = computed(() => slots['prepend-top'] !== undefined);
const error = ref<string | null>(null);

const characterCount = computed(() => {
  const value = model.value || props.value || '';
  return String(value).length;
});

function changed(e: Event): void {
  emit('on:change', e);
  const value = (e.target as HTMLTextAreaElement)?.value;

  error.value = null;
  model.value = value;
}

function blurred(e: Event): void {
  emit('on:blur', e);
}

function focused(e: Event): void {
  emit('on:focus', e);
}

// Expose the focus method for parent components
defineExpose({
  focus: () => element.value?.focus(),
  blur: () => element.value?.blur()
});
</script>

<style scoped lang="scss">
.is-invalid {
  @apply border-2 border-red-300;
}

.readonly {
  @apply bg-gray-50 cursor-not-allowed;

  textarea {
    @apply bg-gray-50 cursor-not-allowed text-gray-600;
  }
}
</style>
