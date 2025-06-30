<template>
  <Modal
    :show="open"
    :title="modalTitle"
    @on:close="closeModal"
    class="sm:px-5"
    @on:toggle="modalReady"
    :modal-class="computedModalClass"
  >
    <div class="mt-2 sm:mt-3" ref="container">
      <p class="font-sans font-medium text-sm leading-5 text-gray-500 mb-2">
        {{ modalDescription }}
      </p>
      <div class="relative">
        <Signature
          v-if="props.type === 'signature'"
          :name="props.name"
          :show-timestamp="props.showTimestamp"
          @on:done="signed"
          @on:cancel="closeModal"
          :close-on-save="false"
        />
        <TypedInitials
          v-else
          :name="props.name"
          :show-timestamp="props.showTimestamp"
          @on:done="signedInitial"
          @on:cancel="closeModal"
          :close-on-save="false"
        />
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import Signature from '@/components/signature/Signature.vue';
import TypedInitials from '@/components/signature/TypedInitials.vue';
import Modal from '@/components/Modal.vue';
import { inject, reactive, ref, computed } from 'vue';
import { FormValidator } from '@/middlewares/form';
import type { TAlert } from '@/models/generic';

const emit = defineEmits<{
  (e: 'on:close'): void;
  (e: 'on:confirm', data: { signature: string; initial: string; signatureWithNoTimeStamp?: string; initialWithNoTimeStamp?: string }): void;
}>();

const props = withDefaults(
  defineProps<{
    type?: 'signature' | 'initials';
    title?: string;
    modalClass?: string;
    name?: string;
    showTimestamp?: boolean;
  }>(),
  {
    type: 'signature',
    title: '',
    showTimestamp: false
  }
);

const modalTitle = computed(() => {
  if (props.title) return props.title;
  return props.type === 'initials' ? 'Add Your Initials' : 'Sign Document';
});

const modalDescription = computed(() => {
  return props.type === 'initials' ? 'Please provide your initials below.' : 'Please provide your signature below.';
});

const container = ref<HTMLElement | null>(null);
const alert = inject('alert') as TAlert;
const open = ref<boolean>(false);
let validator: FormValidator;

const formData = reactive({
  signature: '',
  signatureWithNoTimeStamp: '',
  initial: '',
  initialWithNoTimeStamp: ''
});

function modalReady(): void {
  if (!validator) {
    //@ts-ignore
    validator = new FormValidator(container.value);
  }
}

function signed(signature: string, signatureWithNoTimeStamp?: string): void {
  const error = validator.validate();
  alert();
  if (error !== null) {
    return alert(error);
  }

  formData.signature = signature;
  if (signatureWithNoTimeStamp) {
    formData.signatureWithNoTimeStamp = signatureWithNoTimeStamp;
  }
  closeModal();
  emit('on:confirm', formData);
}
function signedInitial(initial: string, initialWithNoTimeStamp?: string): void {
  const error = validator.validate();
  alert();
  if (error !== null) {
    return alert(error);
  }

  formData.initial = initial;
  if (initialWithNoTimeStamp) {
    formData.initialWithNoTimeStamp = initialWithNoTimeStamp;
  }
  closeModal();
  emit('on:confirm', formData);
}

function openModal(): void {
  open.value = true;
}

function closeModal(): void {
  open.value = false;
}

const computedModalClass = computed(() => {
  let classes = props.modalClass || '';

  if (props.type === 'initials') {
    classes += ' max-w-2xl';
  }

  return classes;
});

defineExpose({ openModal });
</script>

<style scoped lang="scss"></style>
