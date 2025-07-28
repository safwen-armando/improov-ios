<template>
  <Overlay v-if="show" @click="emit('on:close')">
    <div class="px-1 sm:px-3 flex flex-col h-screen justify-center items-center" :class="modalClass">
      <div
        class="bg-white flex flex-col max-h-screen rounded-xl w-full relative overflow-hidden"
        :class="{ 'px-2 sm:px-3': !noGutters }"
        @click.stop
      >
        <div class="flex items-center justify-between px-1 py-2">
          <slot name="title">
            <div class="heading flex justify-between items-center pe-4">
              <h1 class="font-bold text-black text-base sm:text-xl">{{ title }}</h1>
            </div>
          </slot>
          <span v-if="isClosable" class="cursor-pointer leading-none" @click="emit('on:close')">
            <FontAwesomeIcon icon="fa-light fa-xmark" class="size-6" />
          </span>
        </div>
        <div class="overflow-y-auto grow">
          <slot />
        </div>
        <div class="p-2">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Overlay>
</template>

<script setup lang="ts">
import { nextTick, watch } from 'vue';

import Overlay from '@/components/Overlay.vue';

const emit = defineEmits<{
  (e: 'on:close'): void;
  (e: 'on:toggle', flag: boolean): void;
}>();

const props = withDefaults(
  defineProps<{
    isClosable?: boolean;
    title?: string;
    noGutters?: boolean;
    show?: boolean;
    modalClass?: string;
  }>(),
  {
    noGutters: false,
    isClosable: true,
    modalClass: ''
  }
);

watch(
  () => props.show,
  (flag: boolean) => {
    nextTick().then(() => emit('on:toggle', flag));
  },
  { immediate: true }
);
</script>
<style scoped lang="scss"></style>
