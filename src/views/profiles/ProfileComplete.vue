<template>
  <div class="px-10">
    <div class="flex justify-center mb-3 pt-6">
      <Logo :size="40" />
    </div>
    <div class="flex justify-center mb-4 pt-10 max-w-xl mx-auto">
      <img
        class="w-auto h-96 object-cover overflow-hidden"
        src="../../assets/images/OnboardSuccess.svg"
        loading="eager"
      />
    </div>
    <div class="flex justify-center mb-1 pt-5">
      <h1 class="text-lg sm:text-4xl text-black font-bold">Profile Completed!</h1>
    </div>
    <div class="mb-5 text-center">
      <p class="text-base-300 text-sm sm:text-md sm:line-height-41">
        Thank you for pre-registering. Currently, there is no content available for your account
        <!--        You can always edit your profile information under Profile.-->
      </p>
    </div>
    <div class="mb-5 mt-2">
      <!--      <Button size="lg" class="w-full" @click="() => router.push({ name: 'dashboard' })">Go to Dashboard</Button>-->
      <!-- instead of router.push, do a force reload and redirect to the getting-started page -->
      <Button gradient size="lg" class="w-full" @click="goBackHome">Go back Home</Button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.line-height-41 {
  line-height: 41px;
}
</style>
<script lang="ts" setup>
import Logo from '@/components/Logo.vue';
import Button from '@/components/Form/Button.vue';

function goBackHome() {
  window.location.href = '/getting-started';
}
</script>
