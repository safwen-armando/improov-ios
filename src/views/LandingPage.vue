<template>
  <div>
    <DeviceToggle />

    <!-- Native View -->
    <div v-if="isNativeView()">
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
          <p class="text-base-300 text-sm sm:text-xl">
            <FlipWords
              :words="[
                'Flips Direct to You',
                'Funding automated',
                'Construction Budgets Automated',
                'Scopes of work automated',
                'Sale of House Automated'
              ]"
              class="text-center"
            />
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

    <!-- Web View -->
    <div v-else-if="isWebView()" class="w-full">
      <header class="h-12 px-6 sm:px-10 flex items-center justify-between border-b shadow-sm bg-white">
        <div class="flex items-center">
          <Logo :size="30" />
        </div>
        <div class="hidden sm:flex gap-4">
          <Button class="px-5 text-xs" transparent @click="$router.push({ name: 'login' })"> Sign In</Button>
          <Button gradient class="px-5 text-xs" @click="$router.push({ name: 'register' })"> Sign Up</Button>
        </div>
      </header>

      <main class="max-w-6xl mx-auto px-5 sm:px-6 py-10 md:py-16">
        <div class="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div class="text-left order-2 md:order-1">
            <h1 class="text-xl md:text-3xl font-bold mb-4 text-gray-900 leading-tight">Transforming House Flipping</h1>
            <p class="text-sm md:text-base text-gray-600 mb-6 leading-relaxed max-w-lg">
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
            <div class="flex flex-col sm:flex-row justify-start gap-4">
              <Button gradient size="md" class="font-medium px-4" @click="$router.push({ name: 'register' })"
                >Get Started
              </Button>
              <Button size="md" class="font-medium px-4" transparent @click="$router.push({ name: 'login' })"
                >I already have an account
              </Button>
            </div>
          </div>
          <div class="flex justify-center order-1 md:order-2 md:min-h-[60vh]">
            <img src="@/assets/images/home.svg" loading="eager" class="max-w-full" />
            <!-- <img src="@/assets/images/homepage_image.svg" loading="eager" class="max-w-full" /> -->
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
<script lang="ts" setup>
import Logo from '@/components/Logo.vue';
import Button from '@/components/Form/Button.vue';
import DeviceToggle from '@/components/DeviceToggle.vue';
import { useDeviceDetection } from '@/utils/deviceDetection';
import FlipWords from '@/components/FlipWords.vue';

const { isNativeView, isWebView } = useDeviceDetection();
</script>
