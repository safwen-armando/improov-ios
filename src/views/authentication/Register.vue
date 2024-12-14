<template>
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
      <Button
        plain
        class="w-full inline-flex justify-center items-center gap-2 text-base bg-white py-3"
      >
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

      <Input
        v-model="formData.password"
        type="password"
        placeholder="Create a password"
        class="mb-2 sm:mb-4"
      >
        <template #prepend>
          <font-awesome-icon :icon="['fal', 'lock']" />
        </template>
      </Input>
    </div>
    <div class="py-5 sm:py-7 text-sm sm:text-base">
      By signing up, I agree to the
      <router-link to="login" class="text-blue-600 text-sm sm:text-base"
        >Privacy Policy</router-link
      >
      and
      <router-link to="login" class="text-blue-600 text-sm sm:text-base"
        >Terms of Service</router-link
      >
    </div>

    <div class="mt-3 sm:mt-6">
      <Button
        :disabled="isProcessing || !isFilled"
        type="submit"
        size="lg"
        class="w-full"
        @click="submit"
      >
        Create Account
      </Button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, inject, onMounted, reactive, ref } from 'vue'
import Input from '@/components/Form/Input.vue'
import Button from '@/components/Form/Button.vue'
import Separator from '@/components/Separator.vue'
import { useAuthStore } from '@/stores/auth'
import { FormValidator } from '@/middlewares/form'
import type { TAlert } from '@/models/generic'
import { useRouter } from 'vue-router'
import axios from 'axios'

const authStore = useAuthStore()
const router = useRouter()
const popup = inject('alert') as TAlert
const isProcessing = ref<boolean>(false)
const container = ref<HTMLElement | null>(null)
const formData = reactive({
  full_name: '',
  email: '',
  password: '',
})

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  Object.assign(formData, {
    full_name: 'Foo Bar',
    email: 'foobar@teamarmando.com',
    password: 'p@ssw0rd!',
  })
}

const isFilled = computed(
  () =>
    formData.email.trim() !== '' &&
    formData.password.trim() !== '' &&
    formData.full_name.trim().includes(' '),
)

let validator: FormValidator
//@ts-ignore
onMounted(() => (validator = new FormValidator(container.value)))

function submit(): void {
  const error = validator.validate()
  if (error !== null) {
    return popup(error)
  }

  popup()

  isProcessing.value = true
  const names = formData.full_name.trim().split(' ')
  // @ts-ignore
  authStore.setUser({
    ...formData,
    first_name: names.shift() as string,
    last_name: names.join(' '),
  })
  axios
    .post('auth/validate?type=email', authStore.profile)
    .then(() => router.push({ name: 'profile-setup' }))
    .catch(() => (isProcessing.value = false))
}
</script>
<style lang="scss" scoped></style>
