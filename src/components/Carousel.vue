<script setup lang="ts">
import { ref, computed } from 'vue';

const props = withDefaults(
  defineProps<{
    models: unknown[];
    showNavButtons?: boolean;
    maxVisible?: number;
  }>(),
  {
    maxVisible: 3
  }
);

// Normalize models into the { model, id }, we are doing this because the id is needed for transitioning.
const models = props.models.map((model, i) => ({ model, id: i }));
const selected = ref<number>(0);
const startIndex = ref<number>(0);
const transitionName = ref('slide-left');

// Computed property for visible images
const visibleModels = computed(() => models.slice(startIndex.value, startIndex.value + props.maxVisible));

// Select an image
function selectModel(index: number) {
  selected.value = index;
  if (index + 1 >= startIndex.value + props.maxVisible) {
    slideRight();
  } else if (index <= startIndex.value) {
    slideLeft();
  }
}

// Slide the frame to the left
function slideLeft() {
  if (startIndex.value > 0) {
    startIndex.value--;
    transitionName.value = 'slide-right';
  }
}

// Slide the frame to the right
function slideRight() {
  if (startIndex.value + props.maxVisible < models.length) {
    startIndex.value++;
    transitionName.value = 'slide-left';
  }
}
</script>

<template>
  <div class="carousel-container relative">
    <TransitionGroup :name="transitionName" tag="div" class="flex gap-x-2">
      <div v-for="({ model, id }, i) in visibleModels" :key="id" @click="selectModel(i + startIndex)">
        <slot :model="model" :selected="i + startIndex === selected" />
      </div>
    </TransitionGroup>
    <div v-if="showNavButtons" class="flex gap-x-2">
      <button @click="slideLeft" :disabled="startIndex === 0">Prev</button>
      <button @click="slideRight" :disabled="startIndex + maxVisible >= models.length">Next</button>
    </div>
  </div>
</template>

<style scoped>
.slide-right-enter-active,
.slide-left-enter-active {
  transition: transform 0.3s ease-in-out;
}

.slide-right-leave-active,
.slide-left-leave-active {
  transition: transform 0s ease-in-out;
}

.slide-right-enter-from {
  transform: translateX(-30%);
}

.slide-left-enter-from {
  transform: translateX(30%);
}
</style>
