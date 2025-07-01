<template>
  <button
    class="text-center"
    :class="{
      'p-3 rounded-lg': size === 'lg',
      'p-2 rounded-lg text-sm': size === 'md',

      'font-semibold': !plain,

      'bg-gradient-to-br from-primary-600  to-secondary-600': !isOutline && gradient,

      'bg-primary-500 text-white': !isOutline && isPrimary,
      'border border-primary-800': isOutline && isPrimary,
      'text-primary-800': isPrimary || transparent,

      'bg-secondary-500 text-white': !isOutline && secondary,
      'border border-secondary-600': isOutline && secondary,

      'bg-red-600 text-white': !isOutline && red,
      'border border-red-650 text-red-650': isOutline && red,

      'border border-gray-300': transparent,

      'bg-base-50 !text-base-default': transparent && disabled,
      'opacity-40': disabled || loading,
      'inline-flex items-center gap-x-2 text-center justify-center': loading
    }"
    :type="type"
    :disabled="disabled || loading"
  >
    <span
      v-if="loading"
      class="animate-spin size-4 border-[3px] border-current border-t-transparent rounded-full"
      role="status"
      aria-label="loading"
    ></span>
    <slot />
  </button>
</template>
<style></style>
<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    primary?: boolean;
    secondary?: boolean;
    gradient?: boolean;
    red?: boolean;
    type?: 'button' | 'submit' | 'reset';
    transparent?: boolean;
    disabled?: boolean;
    plain?: boolean;
    isOutline?: boolean;
    loading?: boolean;
    size?: 'md' | 'lg';
  }>(),
  {
    primary: true,
    type: 'button',
    size: 'md'
  }
);

const isPrimary = computed(() => props.primary && !props.transparent && !props.red && !props.plain);
</script>
