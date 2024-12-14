<template>
  <div class="sign-box flex text-center bg-white">
    <router-link
      to="login"
      class="w-1/2 pb-3 text-sm sm:text-base border-b-2 border-primary-800 font-semibold text-primary-800"
    >
      Sign In
    </router-link>
    <router-link
      to="register"
      class="w-1/2 pb-3 text-sm sm:text-base border-b-2 text-base-300 border-white font-semibold"
    >
      Sign Up
    </router-link>
  </div>
  <div class="px-3 sm:px-10 py-5 sm:py-9">
    <div>
      <p class="pb-4">
        <b>Password Reset</b>
      </p>
      <div v-if="success" class="py-4">Please enter the 6-digit code we sent to your email address</div>
      <template v-else>
        <p class="pb-4">
          Enter the email address you used when you joined and we'll send you instructions to reset your password.
        </p>
        <p class="pb-4">
          For security reasons, we do NOT store your password. So rest assured that we will never send your password via
          email.
        </p>
      </template>
    </div>

    <div ref="container">
      <template v-if="showPasswords">
        <Input
          v-model="formData.password"
          class="mb-3"
          type="password"
          placeholder="Enter your password"
          required
          minlength="6"
          maxlength="255"
        >
          <template #prepend>
            <FontAwesomeIcon :icon="['fal', 'lock']" />
          </template>
        </Input>

        <Input
          v-model="formData.confirm_password"
          type="password"
          placeholder="Re-Enter your password"
          required
          minlength="6"
          maxlength="255"
        >
          <template #prepend>
            <FontAwesomeIcon :icon="['fal', 'lock']" />
          </template>
        </Input>
      </template>

      <Input
        v-show="!success"
        v-model="formData.email"
        class="mb-2 sm:mb-4"
        placeholder="Enter your email"
        required
        type="email"
      >
        <template #prepend>
          <FontAwesomeIcon :icon="['fal', 'envelope']" />
        </template>
      </Input>

      <Input
        v-if="success && !showPasswords"
        v-model="formData.token"
        class="mb-2 sm:mb-4"
        placeholder="Enter 6 digit code"
        type="number"
        required
      >
        <template #prepend>
          <FontAwesomeIcon icon="fa-light fa-key" />
        </template>
      </Input>
    </div>
    <div class="pt-8 text-right forgot-password-text">
      <div>
        <Button :disabled="isProcessing || !isFilled" type="submit" class="w-full" size="lg" @click="submit">
          Submit
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, nextTick, onMounted, reactive, ref } from 'vue';
import Input from '@/components/Form/Input.vue';
import Button from '@/components/Form/Button.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { FormValidator } from '@/middlewares/form';
import type { TAlert } from '@/models/generic';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();
const isProcessing = ref<boolean>(false);
const container = ref<HTMLElement | null>(null);
const alert = inject('alert') as TAlert;
const success = ref<boolean>(false);
const showPasswords = ref<boolean>(false);
const formData = reactive({
  email: '',
  token: null,
  password: null,
  confirm_password: null
});

const isFilled = computed(() => formData.email.trim() !== '');
let validator: FormValidator;
onMounted(() => {
  validator = new FormValidator(container.value as HTMLElement);
});

function submit(): void {
  const error = validator.validate();
  if (error !== null) {
    return alert(error);
  } else if (showPasswords.value && formData.password !== formData.confirm_password) {
    return alert('Passwords do not match');
  }

  alert();
  isProcessing.value = true;
  axios
    .post('/auth/reset-password', formData)
    .then(() => {
      if (showPasswords.value) {
        alert('Your password has been updated', 'success');
        return router.push({ name: 'login' });
      }

      if (success.value) {
        showPasswords.value = true;
        nextTick().then(() => validator.recalculateInputs());
      } else {
        success.value = true;
      }
    })
    .finally(() => (isProcessing.value = false));
}
</script>

<style lang="scss" scoped></style>
