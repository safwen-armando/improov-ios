<template>
  <div
    class="max-w-3xl w-full flex justify-start items-center gap-3 sm:gap-5 p-3 sm:p-5 rounded-lg border"
    :class="[containerClass, typeClass]"
  >
    <FontAwesomeIcon :icon="icon" size="lg" :class="iconClass" />
    <p class="text-base-300 font-medium text-xs sm:text-sm" :class="textClass">
      <slot>{{ text }}</slot>
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

const props = defineProps<{
  text?: string;
  type?: string;
  textClass?: string;
  containerClass?: string;
}>();

const defaultType = 'info';

const typeClass = computed(() => {
  switch (props.type || defaultType) {
    case 'warning':
      return 'bg-yellow-100 border-yellow-300';
    case 'success':
      return 'bg-green-100 border-green-300';
    case 'error':
      return 'bg-red-100 border-red-300';
    default:
      return 'bg-primary-200 bg-opacity-25 border-primary-300';
  }
});

const icon = computed(() => {
  switch (props.type || defaultType) {
    case 'warning':
      return 'fa-light fa-exclamation-circle';
    case 'success':
      return 'fa-light fa-check-circle';
    case 'error':
      return 'fa-light fa-times-circle';
    default:
      return 'fa-light fa-info-circle';
  }
});

const iconClass = computed(() => {
  switch (props.type || defaultType) {
    case 'warning':
      return 'text-yellow-500';
    case 'success':
      return 'text-green-500';
    case 'error':
      return 'text-red-500';
    default:
      return 'text-primary-500';
  }
});
</script>
