<template>
  <div class="grid gap-2 my-2">
    <div
      v-if="currentIndex !== null"
      class="w-full min-h-32 sm:max-h-[410px] aspect-video flex items-center justify-center overflow-hidden select-none"
    >
      <div class="relative h-full max-w-full transition-all duration-300">
        <span
          class="absolute top-1/2 -translate-y-1/2 left-1 z-10 text-white flex items-center justify-center cursor-pointer select-none"
          :class="{ hidden: currentIndex === 0 }"
          @click="navigate(false)"
        >
          <FontAwesomeIcon icon="fa-duotone fa-circle-chevron-left" class="text-2xl pointer-events-none" />
        </span>

        <!-- Right Button -->
        <span
          class="absolute top-1/2 -translate-y-1/2 right-1 z-10 text-white flex items-center justify-center cursor-pointer select-none"
          :class="{ hidden: currentIndex === lastIndex }"
          @click="navigate(true)"
        >
          <FontAwesomeIcon icon="fa-duotone fa-circle-chevron-right" class="text-2xl pointer-events-none" />
        </span>

        <!-- Image -->
        <Transition>
          <img :key="currentIndex" class="h-full object-contain rounded-lg" :src="images[currentIndex]" alt="" />
        </Transition>

        <!-- Bottom Counter -->
        <div class="absolute start-1/2 -translate-x-1/2 bottom-1">
          <span class="bg-white rounded-3xl text-sm px-3 select-none">
            {{ currentIndex + 1 }} of {{ images.length }}
          </span>
        </div>
      </div>
    </div>

    <div ref="thumbnailScroll" class="flex overflow-x-auto gap-4 p-2 w-full" :class="{ '!gap-1': compact }">
      <div
        v-for="(img, i) in images"
        :ref="(el) => (thumbnailRefs[i] = el as HTMLElement | null)"
        @click="currentIndex = stowed && currentIndex === i ? null : i"
        :key="i"
        class="flex-shrink-0 border-[3px] border-transparent h-12 sm:w-[calc(100%/7-1rem)] rounded-lg sm:h-24 cursor-pointer"
        :class="{
          'outline outline-primary-400': currentIndex === i
        }"
      >
        <img class="w-full h-full object-cover rounded-lg" :src="img" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue';

const props = defineProps<{
  images: string[];
  stowed?: boolean;
  compact?: boolean;
}>();

const currentIndex = ref<number | null>(props.stowed ? null : 0);
const lastIndex = computed(() => props.images.length - 1);

const thumbnailScroll = ref<HTMLElement | null>(null);
const thumbnailRefs = ref<(HTMLElement | null)[]>([]);

function navigate(isForward: boolean) {
  if (currentIndex.value === null) return;

  if (isForward) {
    currentIndex.value = Math.min(currentIndex.value + 1, lastIndex.value);
  } else {
    currentIndex.value = Math.max(currentIndex.value - 1, 0);
  }
}

watch(currentIndex, async (index) => {
  await nextTick();

  if (index !== null) {
    const thumb = thumbnailRefs.value[index];
    if (thumb && 'scrollIntoView' in thumb) {
      thumb.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }
});
</script>

<style scoped lang="scss"></style>
