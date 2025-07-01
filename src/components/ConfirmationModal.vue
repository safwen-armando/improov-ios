<template>
  <Modal modal-class="max-w-lg mx-auto" :show="show" @on:close="emit('on:close')">
    <template #title>
      <div class="w-full text-lg text-black font-bold border-b py-2">
        {{ title || 'Are you sure you want to decline?' }}
      </div>
    </template>
    <slot>
      <p class="py-5 border-b text-black font-normal">{{ msg }}</p>
    </slot>
    <div class="flex justify-end">
      <div class="w-2/3 flex gap-4 mt-4">
        <Button :is-outline="true" @click="emit('on:close')" class="w-1/2 bg-white font-normal text-gray-500">
          {{ cancelText || 'Cancel' }}
        </Button>
        <Button class="w-1/2 bg-red-600 text-white font-normal" @click="emit('on:confirm')">
          {{ confirmText || 'Decline' }}
        </Button>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
import Modal from '@/components/Modal.vue';
import Button from '@/components/Form/Button.vue';

defineProps<{
  show: boolean;
  msg: string;
  title?: string;
  confirmText?: string;
  cancelText?: string;
}>();
const emit = defineEmits<{
  (e: 'on:close'): void;
  (e: 'on:confirm'): void;
}>();
</script>
