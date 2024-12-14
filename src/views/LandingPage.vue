<template>
  <div>
    <div class="flex justify-center mb-3 py-3 sm:py-10">
      <Logo :size="40" />
    </div>
    <div class="flex flex-col h-[calc(100vh-6.5rem)] sm:h-[calc(100vh-10.5rem)] items-center justify-center">
      <div class="flex justify-center mb-4">
        <img src="@/assets/images/homepage_image.svg" loading="eager" />
      </div>
      <div class="flex justify-center mb-5">
        <h1 class="text-lg sm:text-3xl text-black">Transforming House Flipping</h1>
      </div>
      <div class="mb-5">
        <p class="pb-2 text-base-300 text-sm sm:text-xl text-center">
          Connect and collaborate efficiently on house renovations with Improov. Perfect for operators and contractors
          alike.
        </p>
      </div>
      <div class="sm:w-4/5 sm:flex sm:gap-x-5 sm:justify-center">
        <Button class="w-full" size="lg" @click="$router.push({ name: 'register' })">Get Started</Button>
        <Button class="mt-4 sm:mt-0 w-full" size="lg" transparent @click="$router.push({ name: 'login' })">
          I already have an account
        </Button>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import Logo from '@/components/Logo.vue';
import Button from '@/components/Form/Button.vue';
</script>
