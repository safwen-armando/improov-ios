<template>
  <div class="sm:flex justify-between gap-4 text-base-default">
    <div v-if="title" class="mb-2 sm:mb-0 text-base sm:text-lg">{{ title }}</div>
    <slot />
    <div class="sm:flex items-center w-fit mx-auto sm:mx-0">
      <span class="mr-2 text-primary-800 cursor-pointer px-1 text-2xl" @click="update(-1)">
        <FontAwesomeIcon icon="fa-light fa-circle-minus" />
      </span>
      <input :value="input" type="text" class="rounded-3xl w-20 text-center" @change="changed" />
      <span class="ml-2 text-primary-800 cursor-pointer px-1 text-2xl" @click="update(1)">
        <FontAwesomeIcon icon="fa-light fa-circle-plus" />
      </span>
    </div>
    <slot name="append" />
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue';

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void;
}>();

const props = defineProps<{
  min?: number;
  max?: number;
  title?: string;
  modelValue: number;
}>();

const input = ref<number>(props.modelValue ?? 0);
watch(input, (v: number) => emit('update:modelValue', v));

function update(value: number) {
  input.value += value;
  if (props.max !== undefined) {
    input.value = Math.min(input.value, props.max);
  }
  if (props.min !== undefined) {
    input.value = Math.max(input.value, props.min);
  }
}

function changed(e: Event): void {
  input.value = parseInt((e.target as HTMLInputElement)?.value);
}
</script>
