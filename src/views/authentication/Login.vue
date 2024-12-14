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
      <Input v-model="formData.email" class="mb-2 sm:mb-4" placeholder="Enter your email">
        <template #prepend>
          <font-awesome-icon :icon="['fal', 'envelope']" />
        </template>
      </Input>
      <Input v-model="formData.password" type="password" placeholder="Enter your password">
        <template #prepend>
          <font-awesome-icon :icon="['fal', 'lock']" />
        </template>
      </Input>
    </div>

    <div class="pt-8 text-right forgot-password-text">
      <div class="text-sm sm:text-base">
        Forgot your password?
        <router-link to="forgot-password" class="text-sm sm:text-base text-blue-600"
          >Reset password</router-link
        >
      </div>
      <div class="mt-5 sm:mt-10">
        <Button
          :disabled="isProcessing || !isFilled"
          type="submit"
          size="lg"
          class="w-full"
          @click="submit"
        >
          Sign in
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'
import Input from '@/components/Form/Input.vue'
import Button from '@/components/Form/Button.vue'
import Separator from '@/components/Separator.vue'
import type { TAlert } from '@/models/generic'
import { FormValidator } from '@/middlewares/form'

const authStore = useAuthStore()
const container = ref<HTMLElement | null>(null)
const alert = inject('alert') as TAlert
const isProcessing = ref<boolean>(false)
const formData = reactive({
  email: '',
  password: '',
})

if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  Object.assign(formData, {
    email: 'operator@improov.com',
    password: 'password',
  })
}

const isFilled = computed(() => formData.email.trim() !== '' && formData.password.trim() !== '')

let validator: FormValidator
//@ts-ignore
onMounted(() => (validator = new FormValidator(container.value)))

function submit(): void {
  const error = validator.validate()
  if (error !== null) {
    return alert(error)
  }

  alert()
  isProcessing.value = true
  axios
    .post('/auth/login', formData)
    .then(({ data }) => authStore.login(data))
    .catch(() => (isProcessing.value = false))
}
</script>

<style lang="scss" scoped></style>
