<template>
  <div class="controls flex justify-between items-center">
    <div class="text-base direction flex w-fit items-center">
      <span class="rounded-s-lg text-primary-800" @click="view.navigate(false)">
        <FontAwesomeIcon icon="fa-light fa-angle-left" />
      </span>
      <span class="text-black border-x border-gray-300">{{ view.display }}</span>
      <span class="rounded-e-lg text-primary-800" @click="view.navigate(true)">
        <FontAwesomeIcon icon="fa-light fa-angle-right" />
      </span>
    </div>

    <div class="bg-gray-200 flex w-fit items-center rounded-lg calendar-toggle p-1">
      <span @click="view.setType('d')" :class="{ active: view.type === 'd' }">Day</span>
      <span @click="view.setType('w')" :class="{ active: view.type === 'w' }">Week</span>
      <span @click="view.setType('m')" :class="{ active: view.type === 'm' }">Month</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import type { IView } from '@/components/Calendar/types';
import type { UnwrapNestedRefs } from 'vue';

defineProps<{
  view: UnwrapNestedRefs<IView>;
}>();
</script>
<style scoped lang="scss">
.calendar-toggle {
  span {
    @apply w-14 sm:w-16 text-center cursor-pointer inline-block text-xs;
    &.active {
      @apply rounded sm:rounded-lg py-1 sm:py-1.5 shadow-sm bg-white;
    }
  }
}
.direction {
  span {
    @apply px-3 cursor-pointer bg-gray-200 text-xs sm:text-base py-1.5;
  }
}
</style>
