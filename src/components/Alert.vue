<template>
  <Transition name="bounce">
    <div v-if="msg" class="flex gap-3 py-1 px-3 shadow-lg bg-green-50 rounded-lg items-center">
      <div>
        <font-awesome-icon :icon="alert.icon" :class="alert.cls" />
      </div>
      <div class="grow text-black" v-html="msg" />
      <div v-if="closable" class="font-semibold cursor-pointer ps-5 py-1 sm:py-2" @click="$emit('on:close')">
        <font-awesome-icon :icon="['fal', 'xmark']" class="sm:text-xl text-black" />
      </div>
    </div>
  </Transition>
</template>
<script setup lang="ts">
import { computed } from 'vue';

defineEmits<{
  (e: 'on:close'): void;
}>();

const props = defineProps<{
  type?: 'success' | 'info' | 'warning' | 'error';
  msg: string | null;
  closable: boolean;
}>();

const alert = computed(() => {
  if (props.type === 'info') {
    return { icon: 'fa-solid fa-comment-lines', cls: 'text-blue-500' };
  } else if (props.type === 'success') {
    return { icon: 'fa-solid fa-comment-check', cls: 'text-green-500' };
  } else if (props.type === 'warning') {
    return { icon: 'fa-solid fa-comment-exclamation', cls: 'text-yellow-500' };
  }

  return { icon: 'fa-solid fa-comment-xmark', cls: 'text-red-500' };
});
</script>
<style scoped lang="scss">
.bounce-enter-active {
  animation: bounce-in 0.5s;
}

.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}

@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
</style>
