<template>
  <Modal :show="show" @on:close="emit('on:close')">
    <template #title>
      <div class="text-lg text-black font-bold mt-3 border-b py-2">Are you sure you want to decline?</div>
    </template>
    <slot>
      <p class="py-5 border-b text-black font-normal">{{ msg }}</p>
    </slot>
    <div class="flex justify-end">
      <div class="w-2/3 flex gap-4 my-4">
        <Button :is-outline="true" @click="emit('on:close')" class="w-1/2 bg-white font-normal"> Cancel </Button>
        <Button class="w-1/2 bg-red-600 text-white font-normal" @click="emit('on:confirm')"> Decline </Button>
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
}>();
const emit = defineEmits<{
  (e: 'on:close'): void;
  (e: 'on:confirm'): void;
}>();
</script>
