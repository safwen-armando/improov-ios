<template>
  <label v-if="type === 'checkbox'" class="inline-flex">
    <input
      type="checkbox"
      :value="value"
      ref="element"
      @change="changed"
      :checked="isChecked"
      class="ms-1 h-5 w-5 rounded border-[0.12rem] border-primary-500"
      :class="{
        'text-primary-500 focus:outline-primary-500': theme === 'primary',
        'text-yellow-500 focus:outline-yellow-500': theme === 'warning',
        'text-rose-500 focus:outline-red-600': theme === 'danger'
      }"
    />
    <slot>
      <span v-if="label" class="ml-3 -mt-1" :class="{ 'text-gray-400': isChecked && muteChecked }" v-html="label" />
    </slot>
  </label>

  <div v-else class="flex justify-start items-center gap-2">
    <ul class="grid w-full gap-2 grid-cols-2">
      <li v-for="(option, index) in options" :key="`${index}`">
        <input
          type="radio"
          :id="`${name}-option-${option.label}`"
          :name="name"
          @change="changed"
          :value="option.value"
          :checked="isRadioButtonChecked(option.value)"
          class="hidden peer"
          required
        />
        <label
          :for="`${name}-option-${option.label}`"
          class="p-2 sm:p-3 block text-center border border-neutral-400 text-neutral-500 rounded-lg cursor-pointer peer-checked:border-primary-300 peer-checked:bg-primary-300 peer-checked:text-green-900 font-semibold text-sm sm:text-base select-none"
          :class="{
            'peer-checked:bg-primary-300 peer-checked:text-green-900': option.color === 'primary',
            'peer-checked:border-red-600 peer-checked:bg-red-600 peer-checked:text-white': option.color === 'danger'
          }"
        >
          {{ option.label }}
        </label>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | string[] | boolean): void;
  (e: 'on:change', event: Event): void;
}>();

const props = withDefaults(
  defineProps<{
    modelValue?: string | string[] | boolean;
    value?: string | number | boolean;
    checked?: boolean;
    muteChecked?: boolean;
    required?: boolean;
    indeterminate?: boolean;
    label?: string;
    type?: 'checkbox' | 'radio-button';
    options?: { value: boolean | string; label: string; color: 'primary' | 'danger' }[];
    name?: string;
    theme?: 'primary' | 'warning' | 'danger';
  }>(),
  {
    type: 'checkbox',
    name: 'options',
    theme: 'primary'
  }
);

const element = ref<HTMLInputElement | null>(null);
const isChecked = computed(() => {
  return (
    props.checked ||
    (props.value !== undefined && props.modelValue === props.value) ||
    (Array.isArray(props.modelValue) && props.modelValue.includes(String(props.value)))
  );
});

onMounted(() => {
  if (props.indeterminate && element.value !== null) {
    element.value.indeterminate = true;
  }
});

const isRadioButtonChecked = (value: boolean | string): boolean => {
  return props.value === value;
};

function changed(e: Event): void {
  emit('on:change', e);

  if (props.type === 'radio-button') {
    return emit('update:modelValue', (e.target as HTMLInputElement).value);
  }
  const value: string = (e.target as HTMLInputElement).value;
  if (!Array.isArray(props.modelValue)) {
    return emit('update:modelValue', value);
  }

  const checks: string[] = [...props.modelValue];
  const index: number = checks.indexOf(value);
  if (index > -1) {
    checks.splice(index, 1);
  } else {
    checks.push(value);
  }

  emit('update:modelValue', checks);
}
</script>

<style scoped lang="scss"></style>
