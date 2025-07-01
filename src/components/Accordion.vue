<template>
  <div
    :class="[
      'w-full overflow-hidden',
      size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base',
      variant === 'default'
        ? 'bg-white shadow-sm rounded-lg dark:bg-gray-800'
        : variant === 'bordered'
          ? 'bg-white shadow-md rounded-lg dark:bg-gray-800'
          : variant === 'filled'
            ? 'bg-gray-50 shadow-sm rounded-lg dark:bg-gray-700'
            : 'bg-transparent',
      {
        'shadow-lg': elevated,
        'opacity-60 cursor-not-allowed': disabled
      }
    ]"
  >
    <!-- Header Section -->
    <div
      :class="[
        'flex items-center justify-between w-full px-3 py-2 border-b border-gray-100 dark:border-gray-600',
        {
          'cursor-pointer': !disabled,
          'cursor-not-allowed': disabled,
          'bg-gray-200/50': isOpen
        }
      ]"
      @click="collapsible ? toggleAccordion() : null"
      :style="headerStyle"
    >
      <!-- Title Slot -->
      <div class="flex-1 flex items-center">
        <slot name="title">
          <span :class="['font-medium text-gray-900 dark:text-gray-100', size === 'sm' ? 'sm:text-sm' : '']">{{
            title
          }}</span>
        </slot>
      </div>

      <!-- Header Actions Slot -->
      <div class="flex items-center gap-2">
        <slot name="actions"></slot>

        <!-- Chevron Icon -->
        <button
          v-if="showChevron"
          :class="[
            'flex items-center justify-center w-8 h-8 text-gray-500 dark:text-gray-400 focus:outline-none rounded',
            {
              'rotate-180': isOpen,
              'transition-transform duration-150 ease-in-out': enableTransition,
              'cursor-not-allowed': disabled
            }
          ]"
          :disabled="disabled"
          type="button"
          :aria-label="isOpen ? 'Collapse' : 'Expand'"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Content Section -->
    <transition
      v-if="enableTransition"
      name="accordion-content"
      @enter="onEnter"
      @after-enter="onAfterEnter"
      @leave="onLeave"
      @after-leave="onAfterLeave"
    >
      <div v-show="isOpen" :class="['overflow-hidden mt-5', contentPadding ? 'px-3 pb-3' : '']" :style="contentStyle">
        <!-- Main Content Slot -->
        <div class="text-gray-700 dark:text-gray-300">
          <slot name="content">
            <p class="text-sm leading-relaxed">{{ content }}</p>
          </slot>
        </div>

        <!-- Footer Slot -->
        <div v-if="$slots.footer || footer" class="mt-3 pt-3 border-t border-gray-100 dark:border-gray-600">
          <slot name="footer">
            <div class="text-xs text-gray-500 dark:text-gray-400">{{ footer }}</div>
          </slot>
        </div>
      </div>
    </transition>

    <!-- No transition version -->
    <div
      v-else-if="!enableTransition && isOpen"
      :class="['overflow-hidden', contentPadding ? 'px-4 pb-4 sm:px-3 sm:pb-3' : '']"
      :style="contentStyle"
    >
      <!-- Main Content Slot -->
      <div class="text-gray-700 dark:text-gray-300">
        <slot name="content">
          <p class="text-sm leading-relaxed">{{ content }}</p>
        </slot>
      </div>

      <!-- Footer Slot -->
      <div v-if="$slots.footer || footer" class="mt-3 pt-3 border-t border-gray-100 dark:border-gray-600">
        <slot name="footer">
          <div class="text-xs text-gray-500 dark:text-gray-400">{{ footer }}</div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';

interface Props {
  title?: string;
  content?: string;
  footer?: string;

  modelValue?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;

  variant?: 'default' | 'bordered' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  bordered?: boolean;
  elevated?: boolean;
  rounded?: boolean;

  showChevron?: boolean;
  contentPadding?: boolean;
  multiple?: boolean;

  animationDuration?: number;
  enableTransition?: boolean;

  headerBackgroundColor?: string;
  contentBackgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  chevronColor?: string;
  collapsible?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  content: '',
  footer: '',
  modelValue: undefined,
  defaultOpen: false,
  disabled: false,
  variant: 'default',
  size: 'md',
  bordered: false,
  elevated: false,
  rounded: true,
  showChevron: true,
  contentPadding: true,
  multiple: false,
  animationDuration: 150,
  enableTransition: true,
  headerBackgroundColor: '',
  contentBackgroundColor: '',
  borderColor: '',
  textColor: '',
  chevronColor: '',
  collapsible: true
});

interface Emits {
  (e: 'update:modelValue', value: boolean): void;
  (e: 'toggle', value: boolean): void;
  (e: 'open'): void;
  (e: 'close'): void;
}

const emit = defineEmits<Emits>();

const isOpen = ref(props.modelValue ?? props.defaultOpen);

watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue !== undefined) {
      isOpen.value = newValue;
    }
  }
);

const headerStyle = computed(() => ({
  ...(props.headerBackgroundColor && { backgroundColor: props.headerBackgroundColor }),
  ...(props.textColor && { color: props.textColor }),
  ...(props.borderColor && { borderColor: props.borderColor })
}));

const contentStyle = computed(() => ({
  ...(props.contentBackgroundColor && { backgroundColor: props.contentBackgroundColor }),
  '--animation-duration': `${props.animationDuration}ms`
}));

const toggleAccordion = () => {
  if (props.disabled) return;

  isOpen.value = !isOpen.value;

  emit('update:modelValue', isOpen.value);
  emit('toggle', isOpen.value);

  if (isOpen.value) {
    emit('open');
  } else {
    emit('close');
  }
};

const onEnter = (el: Element) => {
  const element = el as HTMLElement;
  element.style.height = '0';
  void element.offsetHeight; // Force reflow
  element.style.height = element.scrollHeight + 'px';
};

const onAfterEnter = (el: Element) => {
  const element = el as HTMLElement;
  element.style.height = 'auto';
};

const onLeave = (el: Element) => {
  const element = el as HTMLElement;
  element.style.height = element.scrollHeight + 'px';
  void element.offsetHeight; // Force reflow
  element.style.height = '0';
};

const onAfterLeave = (el: Element) => {
  const element = el as HTMLElement;
  element.style.height = 'auto';
};

defineExpose({
  toggle: toggleAccordion,
  open: () => {
    if (!props.disabled) {
      isOpen.value = true;
      emit('update:modelValue', true);
      emit('open');
    }
  },
  close: () => {
    if (!props.disabled) {
      isOpen.value = false;
      emit('update:modelValue', false);
      emit('close');
    }
  },
  isOpen: () => isOpen.value
});
</script>

<style scoped>
.accordion-content-enter-active,
.accordion-content-leave-active {
  transition: height var(--animation-duration, 150ms) ease-in-out;
}

.accordion-content-enter-from,
.accordion-content-leave-to {
  height: 0;
}
</style>
