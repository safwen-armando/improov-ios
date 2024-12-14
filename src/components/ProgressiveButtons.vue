<template>
  <div class="py-3 border-t text-right grid grid-cols-2 gap-2 sm:block">
    <Button is-outline class="sm:py-3 sm:px-10" red @click="emit('on:cancel')">{{ cancelText }}</Button>
    <Button primary class="sm:py-3 sm:px-10 sm:ms-2" @click="emit('on:confirm')">{{ text }}</Button>
  </div>
</template>
<script setup lang="ts">
import Button from '@/components/Form/Button.vue';

const emit = defineEmits<{
  (e: 'on:cancel'): void;
  (e: 'on:confirm'): void;
}>();

withDefaults(
  defineProps<{
    cancelText?: string;
    text?: string;
  }>(),
  {
    cancelText: 'Cancel',
    text: 'Submit'
  }
);
</script>
<style scoped lang="scss"></style>
