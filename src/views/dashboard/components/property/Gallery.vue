<template>
  <div class="grid gap-2 my-2">
    <div v-if="currentIndex !== null" class="relative min-h-32 sm:max-h-[410px] overflow-hidden">
      <span
        :class="{ 'opacity-20': currentIndex === 0 }"
        @click="navigate(false)"
        class="absolute top-2/4 left-0 px-1 sm:px-3 cursor-pointer"
      >
        <FontAwesomeIcon icon="fa-duotone fa-circle-chevron-left" class="text-2xl" />
      </span>
      <span
        :class="{ 'opacity-20': currentIndex === lastIndex }"
        @click="navigate(true)"
        class="absolute top-2/4 right-0 px-1 sm:px-3 cursor-pointer"
      >
        <FontAwesomeIcon icon="fa-duotone fa-circle-chevron-right" class="text-2xl" />
      </span>

      <Transition>
        <img :key="currentIndex" class="h-full w-auto rounded-lg mx-auto" :src="images[currentIndex]" alt="" />
      </Transition>
      <div class="text-center absolute bottom-1 w-full">
        <span class="bg-white rounded-3xl text-[14px] px-3"> {{ currentIndex + 1 }} of {{ images.length }} </span>
      </div>
    </div>
    <div class="grid grid-cols-7 gap-4" :class="{ '!gap-1': compact }">
      <div
        v-for="(img, i) in images"
        v-show="isVisible(i)"
        @click="currentIndex = stowed && currentIndex === i ? null : i"
        :key="i"
        class="border-[3px] h-10 rounded-lg sm:h-[100px] overflow-hidden cursor-pointer"
        :class="{
          'border-primary-200': currentIndex === i,
          'border-transparent': currentIndex !== i
        }"
      >
        <img class="w-full h-full" :src="img" alt="" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps<{
  images: string[];
  stowed?: boolean;
  compact?: boolean;
}>();

const currentIndex = ref<number | null>(props.stowed ? null : 0);
const lastIndex = computed(() => props.images.length - 1);

function navigate(isForward: boolean) {
  if (isForward) {
    currentIndex.value = Math.min(currentIndex.value! + 1, lastIndex.value);
  } else {
    currentIndex.value = Math.max(currentIndex.value! - 1, 0);
  }
}

function isVisible(index: number): boolean {
  const last4 = lastIndex.value - 6;

  return (
    (currentIndex.value! >= last4 && index >= last4) || // stop loading next when we get to the last.
    (index < currentIndex.value! + 7 && // show next 4
      index > currentIndex.value! - 1) // current image should always be at the start of the list.*/
  );
}
</script>
<style scoped lang="scss"></style>
