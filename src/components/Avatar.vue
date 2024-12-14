<template>
  <div
    class="capitalize font-bold text-white bg-primary-500 rounded-full text-center py-1 px-1.5 text-sm sm:py-1.5 sm:px-2.5 sm:text-base w-fit font-mono"
  >
    {{ initial }}
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import type { UserInterface } from '@/models/user';

const props = defineProps<{
  user: UserInterface | null;
}>();

const initial = computed(() => {
  if (props.user === null) {
    return 'NA';
  }

  return `${props.user.first_name[0]}${props.user.last_name[0]}`;
});
</script>
<style scoped></style>
