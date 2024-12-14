<script setup lang="ts">
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import type { IRoomPictureRequirement } from '@/models/property.ts';
import { ref } from 'vue';

const props = defineProps<{
  renovationId: number;
}>();

const pictureRequirements = ref<IRoomPictureRequirement | null>(null);

axios.get(`renovations/${props.renovationId}/check-picture-requirement`).then(({ data }) => {
  pictureRequirements.value = data;
});
</script>

<template>
  <div class="p-2">
    <Loading v-if="pictureRequirements === null" />
    <div v-else>All room tasks need to be complete</div>
  </div>
</template>

<style scoped></style>
