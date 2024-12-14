<template>
  <div :class="{ 'toggled': expand, 'pointer-events-none': disabled }" ref="container">
    <div
      @click="toggle"
      class="text-white cursor-pointer rounded-lg heading relative"
      :class="{
        [color.bg]: true,
        '!bg-gray-400 !text-gray-600': disabled && !type.endsWith('-bg'),
        'opacity-30 !cursor-default': disabled,
        'py-2 px-4': hasSubtitle,
        'py-3 sm:py-4 px-2 sm:px-4': !hasSubtitle
      }"
    >
      <svg
        v-show="showPattern"
        width="178"
        height="24"
        viewBox="0 0 178 24"
        xmlns="http://www.w3.org/2000/svg"
        class="absolute top-0 left-0 z-0 brightness-95"
        :class="{ [color.fill]: true }"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M177.35 0C175.104 3.91545 161.347 14.9259 104.671 19.9203C49.6831 24.766 13.4584 23.0995 -0.0120659 21.5333L-0.0119746 20C-0.0119766 8.95431 8.94235 7.24978e-06 19.988 6.77427e-06L177.35 0Z"
        />
      </svg>

      <svg
        v-show="showPattern"
        width="299"
        height="46"
        viewBox="0 0 299 46"
        xmlns="http://www.w3.org/2000/svg"
        class="absolute bottom-0 right-0 z-0 brightness-95"
        :class="{ [color.fill]: true }"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M299 35.1224C298.934 46.1118 290.005 55.0001 279 55.0001H0.4769C12.3237 44.8125 61.8068 24.4378 164.969 24.4378C268.132 24.4378 297.307 8.59061 299 0.666992V35.1224Z"
        />
      </svg>

      <div class="flex items-center relative gap-4 sm:gap-6 z-[1]">
        <div class="grow">
          <slot name="title">
            <h3 v-if="title" class="text-sm title sm:text-base font-bold">{{ title }}</h3>
          </slot>
          <slot name="sub-title">
            <p v-if="subtitle" class="mt-1 sub-title text-xs sm:text-sm">{{ subtitle }}</p>
          </slot>
          <slot />
        </div>
        <div>
          <slot name="label">
            <div v-if="label" class="min-w-40 text-sm">{{ label }}</div>
          </slot>
        </div>
        <div v-if="!noAction" class="text-xl">
          <FontAwesomeIcon v-if="hasContent" icon="fa-solid fa-chevron-down" class="toggle-icon" />
          <FontAwesomeIcon v-else icon="fa-solid fa-chevron-right" />
        </div>
      </div>
      <slot name="header-content" />
    </div>
    <p class="content hidden relative rounded-b-lg z-[1]">
      <slot name="content" />
    </p>
  </div>
</template>
<script lang="ts">
export type actionCardTypes =
  | 'primary'
  | 'primary-bg'
  | 'orange'
  | 'orange-bg'
  | 'green'
  | 'purple'
  | 'purple-bg'
  | 'blue'
  | 'blue-bg';
</script>
<script setup lang="ts">
import { computed, ref, useSlots } from 'vue';

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
    label?: string;
    expand?: boolean;
    disabled?: boolean;
    canToggle?: boolean;
    noAction?: boolean;
    type?: actionCardTypes;
    noPattern?: boolean;
  }>(),
  {
    canToggle: true,
    type: 'green'
  }
);

const colors = {
  primary: { bg: 'bg-primary-300', fill: 'fill-primary-300' },
  orange: { bg: 'bg-orange-250', fill: 'fill-orange-250' },
  green: { bg: 'bg-green-800', fill: 'fill-green-800' },
  purple: { bg: 'bg-purple-600', fill: 'fill-purple-600' },
  blue: { bg: 'bg-blue-600', fill: 'fill-blue-600' }
};

const slot = useSlots();
const showPattern = computed(() => !props.noPattern && props.type.endsWith('-bg'));
const color = computed<{ bg: string; fill: string }>(() => {
  // @ts-ignore
  return colors[props.type.replace(/\-bg$/, '')];
});
const container = ref<HTMLDivElement | null>(null);
const hasSubtitle = computed(() => slot.subtitle !== undefined);
const hasContent = computed(() => slot.content !== undefined);

function toggle() {
  if (hasContent.value) {
    container.value?.classList.toggle('toggled');
  }
}
</script>
<style scoped lang="scss">
.toggled {
  .heading {
    @apply rounded-b-none;
  }

  .content {
    @apply block;
  }

  .toggle-icon {
    rotate: 180deg;
  }
}
</style>
