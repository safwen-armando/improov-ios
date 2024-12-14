<template>
  <div class="h-[204px] relative">
    <div class="absolute backdrop-blur-md bg-white/30 inset-0">
      <div class="text-xl uppercase text-primary-500 text-center mt-20 shadow p-2 bg-white/50">
        {{ text }}
      </div>
    </div>
    <img :src="img" class="h-full w-full" :alt="text" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    text?: string;
    imgPath?: string;
  }>(),
  {
    text: 'Image not available',
    imgPath: '@assets/images/property-sample.jpg'
  }
);

const img = computed(() => new URL(props.imgPath.replace('@', '../../../'), import.meta.url).toString());
</script>
<style scoped></style>
