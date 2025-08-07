<template>
  <div>
    <DeviceToggle />

    <!-- Native View -->
    <div v-if="isNativeView()">
      <div class="sign-box flex text-center bg-white">
        <router-link
          to="login"
          class="w-1/2 pb-3 text-sm sm:text-base border-b-2 border-white text-base-300 font-semibold"
        >
          Sign In
        </router-link>
        <router-link
          to="register"
          class="w-1/2 text-sm sm:text-base pb-3 border-b-2 border-primary-800 text-primary-800 font-semibold"
        >
          Sign Up
        </router-link>
      </div>
      <div class="px-3 sm:px-10 py-5 sm:py-9">
        <template v-if="false">
          <Button plain class="w-full inline-flex justify-center items-center gap-2 text-base bg-white py-3">
            <img src="@/assets/images/gmail-output.svg" alt="Icon" class="w-5 sm:w-7" />
            <span class="text-sm sm:text-base">Sign in with Google</span>
          </Button>

          <Separator class="sm:my-6 text-sm">or continue with email</Separator>
        </template>

        <div ref="container">
          <Input v-model="formData.full_name" placeholder="First and last name" class="mb-2 sm:mb-4">
            <template #prepend>
              <font-awesome-icon :icon="['fal', 'user']" />
            </template>
          </Input>

          <Input v-model="formData.email" placeholder="Enter your email" class="mb-2 sm:mb-4">
            <template #prepend>
              <font-awesome-icon :icon="['fal', 'envelope']" />
            </template>
          </Input>

          <Input v-model="formData.password" type="password" placeholder="Create a password" class="mb-2 sm:mb-4">
            <template #prepend>
              <font-awesome-icon :icon="['fal', 'lock']" />
            </template>
          </Input>
        </div>
        <div class="py-5 sm:py-7 text-sm sm:text-base">
          By signing up, I agree to the
          <router-link to="login" class="text-blue-600 text-sm sm:text-base">Privacy Policy</router-link>
          and
          <router-link to="login" class="text-blue-600 text-sm sm:text-base">Terms of Service</router-link>
        </div>

        <div class="mt-3 sm:mt-6">
          <Button gradient :disabled="isProcessing || !isFilled" type="submit" size="lg" class="w-full" @click="submit">
            Create Account
          </Button>
        </div>
      </div>
    </div>

    <!-- Web View -->
    <div v-else-if="isWebView()">
      <main class="flex flex-col justify-center py-10 sm:px-6 lg:px-8">
        <div class="flex justify-center mx-auto w-48 animate-bounce">
          <img src="@/assets/images/home.svg" loading="eager" />
        </div>
        <div class="sm:mx-auto sm:w-full sm:max-w-md text-center mb-4">
          <h2 class="mt-2 text-lg font-bold text-gray-900">Create your account</h2>
          <p class="mt-1 text-xs text-gray-600">
            <FlipWords
              :words="[
                'Flips Direct to You',
                'Funding automated',
                'Construction Budgets Automated',
                'Scopes of work automated',
                'Sale of House Automated'
              ]"
            />
          </p>
        </div>

        <div class="sm:mx-auto sm:w-full sm:max-w-md">
          <div class="bg-white py-8 px-6 lg:py-10 lg:px-8 sm:rounded-lg shadow-md border border-gray-100">
            <form @submit.prevent="submit" class="space-y-4">
              <div>
                <label for="fullname" class="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                <Input
                  id="fullname"
                  v-model="formData.full_name"
                  placeholder="First and last name"
                  class="rounded-md border border-gray-300"
                >
                  <template #prepend>
                    <font-awesome-icon :icon="['fal', 'user']" />
                  </template>
                </Input>
              </div>

              <div>
                <label for="email" class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <Input
                  id="email"
                  v-model="formData.email"
                  placeholder="Enter your email"
                  class="rounded-md border border-gray-300"
                >
                  <template #prepend>
                    <font-awesome-icon :icon="['fal', 'envelope']" />
                  </template>
                </Input>
              </div>

              <div>
                <label for="password" class="block text-xs font-medium text-gray-700 mb-1">Password</label>
                <Input
                  id="password"
                  v-model="formData.password"
                  type="password"
                  placeholder="Create a password"
                  class="rounded-md border border-gray-300"
                >
                  <template #prepend>
                    <font-awesome-icon :icon="['fal', 'lock']" />
                  </template>
                </Input>
              </div>

              <div class="text-xs text-gray-600">
                By signing up, I agree to the
                <router-link to="login" class="font-medium text-primary-500 hover:text-primary-800">
                  Privacy Policy
                </router-link>
                and
                <router-link to="login" class="font-medium text-primary-500 hover:text-primary-800">
                  Terms of Service
                </router-link>
              </div>

              <div>
                <Button
                  gradient
                  :disabled="isProcessing || !isFilled"
                  type="submit"
                  size="lg"
                  class="w-full py-2"
                  @click="submit"
                >
                  Create Account
                </Button>
              </div>
            </form>

            <div class="mt-16">
              <div class="relative">
                <div class="absolute inset-0 flex items-center">
                  <div class="w-full border-t border-gray-200"></div>
                </div>
                <div class="relative flex justify-center text-xs">
                  <span class="px-2 bg-white text-gray-500">Already have an account?</span>
                </div>
              </div>

              <div class="mt-4">
                <router-link
                  to="login"
                  class="block w-full text-center bg-primary-200/50 font-medium text-primary-800 py-2 rounded-md text-sm"
                >
                  Sign in instead
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, inject, onMounted, reactive, ref } from 'vue';
import Input from '@/components/Form/Input.vue';
import Button from '@/components/Form/Button.vue';
import Separator from '@/components/Separator.vue';
import DeviceToggle from '@/components/DeviceToggle.vue';
import { useDeviceDetection } from '@/utils/deviceDetection';
import { useAuthStore } from '@/stores/auth';
import { FormValidator } from '@/middlewares/form';
import type { TAlert } from '@/models/generic';
import { useRouter } from 'vue-router';
import axios from 'axios';
import FlipWords from '@/components/FlipWords.vue';

const { isNativeView, isWebView } = useDeviceDetection();
const authStore = useAuthStore();
const router = useRouter();
const popup = inject('alert') as TAlert;
const isProcessing = ref<boolean>(false);
const container = ref<HTMLElement | null>(null);
const formData = reactive({
  full_name: '',
  email: '',
  password: ''
});

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  Object.assign(formData, {
    full_name: 'Foo Bar',
    email: 'foobar@teamarmando.com',
    password: 'p@ssw0rd!'
  });
}

const isFilled = computed(
  () => formData.email.trim() !== '' && formData.password.trim() !== '' && formData.full_name.trim().includes(' ')
);

let validator: FormValidator;
//@ts-ignore
onMounted(() => (validator = new FormValidator(container.value)));

function submit(): void {
  const error = validator.validate();
  if (error !== null) {
    return popup(error);
  }

  popup();

  isProcessing.value = true;
  const names = formData.full_name.trim().split(' ');
  // @ts-ignore
  authStore.setUser({
    ...formData,
    first_name: names.shift() as string,
    last_name: names.join(' ')
  });
  axios
    .post('auth/validate?type=email', authStore.profile)
    .then(() => router.push({ name: 'profile-setup' }))
    .catch(() => (isProcessing.value = false));
}
</script>
