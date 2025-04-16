<template>
  <div>
    <DeviceToggle />

    <!-- Native View -->
    <div v-if="isNativeView()">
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
              For security reasons, we do NOT store your password. So rest assured that we will never send your password
              via email.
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
    </div>

    <!-- Web View -->
    <div v-else-if="isWebView()">
      <main class="flex flex-col justify-center py-10 sm:px-6 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-md text-center mb-4">
          <h2 class="mt-2 text-lg font-bold text-gray-900">Reset Password</h2>
          <template v-if="success && !showPasswords">
            <p class="mt-1 text-xs text-gray-600">Please enter the verification code sent to your email</p>
          </template>
          <template v-else-if="showPasswords">
            <p class="mt-1 text-xs text-gray-600">Create a new password for your account</p>
          </template>
          <template v-else>
            <p class="mt-1 text-xs text-gray-600">We'll send you instructions to reset your password</p>
          </template>
        </div>

        <div class="sm:mx-auto sm:w-full sm:max-w-md">
          <div class="bg-white py-8 px-6 lg:py-10 lg:px-8 sm:rounded-lg shadow-md border border-gray-100">
            <form @submit.prevent="submit" class="space-y-4">
              <template v-if="!success && !showPasswords">
                <div>
                  <label for="email" class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                  <Input
                    id="email"
                    v-model="formData.email"
                    placeholder="Enter your email"
                    required
                    type="email"
                    class="rounded-md border border-gray-200"
                  >
                    <template #prepend>
                      <FontAwesomeIcon :icon="['fal', 'envelope']" />
                    </template>
                  </Input>
                  <p class="text-xs text-gray-500 mt-2">Enter the email address you used when you joined.</p>
                  <p class="text-xs text-gray-500 mt-5">
                    For security reasons, we do NOT store your password. So rest assured that we will never send your
                    password via email.
                  </p>
                </div>
              </template>

              <template v-if="success && !showPasswords">
                <div>
                  <label for="token" class="block text-xs font-medium text-gray-700 mb-1">Verification Code</label>
                  <Input
                    id="token"
                    v-model="formData.token"
                    placeholder="Enter 6 digit code"
                    type="number"
                    required
                    class="rounded-md border border-gray-200"
                  >
                    <template #prepend>
                      <FontAwesomeIcon icon="fa-light fa-key" />
                    </template>
                  </Input>
                </div>
              </template>

              <template v-if="showPasswords">
                <div>
                  <label for="password" class="block text-xs font-medium text-gray-700 mb-1">New Password</label>
                  <Input
                    id="password"
                    v-model="formData.password"
                    type="password"
                    placeholder="Enter your password"
                    required
                    minlength="6"
                    maxlength="255"
                    class="rounded-md border border-gray-200"
                  >
                    <template #prepend>
                      <FontAwesomeIcon :icon="['fal', 'lock']" />
                    </template>
                  </Input>
                </div>

                <div>
                  <label for="confirm_password" class="block text-xs font-medium text-gray-700 mb-1"
                    >Confirm Password</label
                  >
                  <Input
                    id="confirm_password"
                    v-model="formData.confirm_password"
                    type="password"
                    placeholder="Re-Enter your password"
                    required
                    minlength="6"
                    maxlength="255"
                    class="rounded-md border border-gray-200"
                  >
                    <template #prepend>
                      <FontAwesomeIcon :icon="['fal', 'lock']" />
                    </template>
                  </Input>
                </div>
              </template>

              <div>
                <Button
                  :disabled="isProcessing || !isFilled"
                  type="submit"
                  size="lg"
                  class="w-full py-2"
                  @click="submit"
                >
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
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
import DeviceToggle from '@/components/DeviceToggle.vue';
import { useDeviceDetection } from '@/utils/deviceDetection';

const router = useRouter();
const isProcessing = ref<boolean>(false);
const container = ref<HTMLElement | null>(null);
const alert = inject('alert') as TAlert;
const success = ref<boolean>(false);
const showPasswords = ref<boolean>(false);
const { isNativeView, isWebView } = useDeviceDetection();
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
