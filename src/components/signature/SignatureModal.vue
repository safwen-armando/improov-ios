<template>
  <Modal
    :show="open"
    title="Adopt your signature to accept the contract"
    @on:close="closeModal"
    class="sm:px-5"
    @on:toggle="modalReady"
    :modal-class="modalClass"
  >
    <div class="mt-2 sm:mt-3" ref="container">
      <p class="font-sans font-medium text-sm leading-5 text-gray-500 mb-2">
        Confirm your name, initials, and signature.
      </p>
      <div class="mb-2">
        <label for="initial" class="block text-xs sm:text-sm mb-1 sm:mb-2">Initial</label>
        <!-- @vue-ignore -->
        <Input
          v-model="formData.initial"
          id="initial"
          :placeholder="`e.g. ${user?.first_name?.[0] || ''}.${user?.last_name?.[0] || ''}.`"
          class="border"
          size="sm"
          required
          pattern="^[A-Z]([A-Z\.]){1,10}$"
          data-pattern-msg="must contain only uppercase letters and periods, and be between 2 and 6 characters long."
        />
      </div>
      <div class="relative">
        <Signature
          has-initial
          :initial="formData.initial"
          :name="props.name"
          :show-timestamp="props.showTimestamp"
          @on:done="signed"
          @on:cancel="closeModal"
          :close-on-save="false"
        />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
import Input from '@/components/Form/Input.vue';
import Signature from '@/components/signature/Signature.vue';
import Modal from '@/components/Modal.vue';
import { inject, reactive, ref } from 'vue';
import { FormValidator } from '@/middlewares/form';
import type { TAlert } from '@/models/generic';
import { useAuthStore } from '@/stores/auth';
const emit = defineEmits<{
  (e: 'on:close'): void;
  (e: 'on:confirm', data: { initial: string; signature: string }): void;
}>();

const props = withDefaults(
  defineProps<{
    type: 'name' | 'initial' | 'signature';
    title: string;
    modalClass?: string;
    name?: string;
    showTimestamp?: boolean;
  }>(),
  {
    type: 'signature',
    showTimestamp: false
  }
);

const { user } = useAuthStore();
const container = ref<HTMLElement | null>(null);
const alert = inject('alert') as TAlert;
const open = ref<boolean>(false);
let validator: FormValidator;

const formData = reactive({
  initial: '',
  initialWithNoTimeStamp: '',
  signature: '',
  signatureWithNoTimeStamp: ''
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

function openModal(): void {
  open.value = true;
}
function closeModal(): void {
  open.value = false;
}
defineExpose({ openModal });
</script>
<style scoped lang="scss"></style>
