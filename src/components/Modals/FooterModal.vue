<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  (e: 'on:close'): void;
}>();

defineProps<{
  flat?: boolean;
  transparent?: boolean;
  show?: boolean;
}>();

const transitioned = ref<boolean>(false);

function close() {
  emit('on:close');
}
</script>

<template>
  <div
    class="bg-white px-3 pt-3 pb-2 fixed bottom-12 w-full left-0 rounded-t-xl container"
    :class="{
      'backdrop-blur-sm bg-white/30': transparent,
      'shadow-t': !flat,
      'show': show,
      'z-20': transitioned && show
    }"
    @transitionend="() => (transitioned = true)"
  >
    <div class="relative">
      <div class="absolute text-center w-full -top-8">
        <button class="bg-primary-300 text-white rounded-full pb-0.5 border-2 border-white text-sm px-3" @click="close">
          close
        </button>
      </div>
      <div class="mt-2">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  transition: transform 0.3s ease-in-out;
  transform: translateY(120%);
  &.show {
    transform: translateY(0);
  }
  .shadow-t {
    -moz-box-shadow: -7px -7px 10px rgba(0, 0, 0, 0.1);
    -webkit-box-shadow: -7px -7px 10px rgba(0, 0, 0, 0.1);
    box-shadow: -7px -7px 10px rgba(0, 0, 0, 0.1);
  }
}
</style>
