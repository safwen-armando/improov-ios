<script setup lang="ts">
import { ref } from 'vue';

const expanded = ref<boolean>(false);
</script>

<template>
  <div :class="{ 'relative': !expanded, 'absolute bg-white z-[10] inset-0': expanded }">
    <div
      :title="expanded ? 'Collapsed' : 'Expand'"
      :class="{ fixed: expanded, absolute: !expanded }"
      class="text-primary-800 px-2 py-1 z-[11] bg-gray-100 rounded-md right-1 top-1"
    >
      <span v-if="!expanded" @click="() => (expanded = true)">
        <FontAwesomeIcon icon="fa-solid fa-expand" />
      </span>
      <span v-else @click="() => (expanded = false)">
        <FontAwesomeIcon icon="fa-regular fa-circle-xmark" class="size-6" />
      </span>
    </div>
    <div class="content relative">
      <slot :expanded="expanded" />
    </div>
  </div>
</template>

<style scoped></style>
